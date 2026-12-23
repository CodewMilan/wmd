import { agent, createOmega, defineTool, type JsonValue, type OmegaApp } from "@future-agi/omega-core";
import { config } from "../config.ts";
import { integrateBranch } from "../gate/integrate.ts";
import { builder } from "./agents/builder.ts";
import { gatekeeper } from "./agents/gatekeeper.ts";
import { reviewer } from "./agents/reviewer.ts";
import { scout } from "./agents/scout.ts";
import { scribe } from "./agents/scribe.ts";
import { watchMain, type WatchResult } from "./agents/watcher.ts";
import type { BuildResult, GateResult, IntegrateResult, ReviewResult, WorkItem } from "../types.ts";

/**
 * The crew is a real Omega app: five agents registered on the runtime, each
 * owning one phase tool. The loop dispatches a phase by executing that agent's
 * tool through the app's tool registry (runDeterministicStep). Every phase
 * therefore goes through Omega — there is no direct call to the phase functions
 * from the loop.
 *
 * Phase work is deterministic (disk + git + Tirion + Sonar), so the tools do
 * the work themselves rather than asking the model to. This keeps the run
 * unattended-safe (no model prompt can block the 6-hour run) while the
 * orchestration, agent identities, and handoff order live in Omega.
 */

export type CrewRole = "scout" | "builder" | "gatekeeper" | "watch" | "reviewer" | "integrator" | "scribe";

const TOOL_BY_ROLE: Record<CrewRole, string> = {
  scout: "pick_next",
  builder: "build_item",
  gatekeeper: "run_gate",
  watch: "watch_main",
  reviewer: "review_diff",
  integrator: "integrate_branch",
  scribe: "write_log",
};

// A phase tool does local filesystem/git/network work and does not touch the
// runtime sandbox or memory, so dispatch supplies a minimal execution context.
// Casting is confined to this one place.
const EMPTY_CONTEXT = {} as never;

interface StepArgs {
  item?: WorkItem | null;
  attempt?: number;
  branch?: string;
  filesChanged?: string[];
  shippedAcceptance?: string[];
  logInput?: Parameters<typeof scribe>[0];
}

/** Round-trip a plain result object to a JsonValue the tool contract accepts. */
function asJson(value: unknown): JsonValue {
  return (value === undefined ? null : JSON.parse(JSON.stringify(value))) as JsonValue;
}

function buildCrewApp(): OmegaApp {
  const pickNext = defineTool({
    name: "pick_next",
    description: "Read disk state and return the next pending work item, or null.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: async () => {
      const item = await scout();
      return asJson(item);
    },
  });

  const buildItem = defineTool({
    name: "build_item",
    description: "Invoke Tirion for the current item on a deterministic branch.",
    inputSchema: {
      type: "object",
      properties: { itemId: { type: "string" }, attempt: { type: "number" } },
      required: ["itemId", "attempt"],
      additionalProperties: true,
    },
    execute: async (input) => {
      const { item, attempt } = input as unknown as { item: WorkItem; attempt: number };
      return asJson(await builder(item, attempt));
    },
  });

  const runGate = defineTool({
    name: "run_gate",
    description: "Run tests, acceptance tests, and the SonarQube branch gate.",
    inputSchema: { type: "object", properties: {}, additionalProperties: true },
    execute: async (input) => {
      const { item } = input as unknown as { item: WorkItem };
      return asJson(await gatekeeper(item));
    },
  });

  const watchMainTool = defineTool({
    name: "watch_main",
    description: "Re-run main's tests, shipped acceptance tests, and read the Sonar gate on main.",
    inputSchema: { type: "object", properties: {}, additionalProperties: true },
    execute: async (input) => {
      const { shippedAcceptance } = input as unknown as { shippedAcceptance: string[] };
      return asJson(await watchMain(shippedAcceptance));
    },
  });

  const reviewDiff = defineTool({
    name: "review_diff",
    description: "Reject delete-only, oversized, or out-of-scope diffs.",
    inputSchema: { type: "object", properties: {}, additionalProperties: true },
    execute: async (input) => {
      const { item, filesChanged } = input as unknown as {
        item: WorkItem;
        filesChanged: string[];
      };
      return asJson(await reviewer(item, filesChanged));
    },
  });

  const integrateBranchTool = defineTool({
    name: "integrate_branch",
    description: "Push the branch, open a PR, wait for the SonarCloud PR gate, and merge on green.",
    inputSchema: { type: "object", properties: {}, additionalProperties: true },
    execute: async (input) => {
      const { item, branch } = input as unknown as { item: WorkItem; branch: string };
      return asJson(await integrateBranch(item, branch));
    },
  });

  const writeLog = defineTool({
    name: "write_log",
    description: "Append a timestamped, deduped log line.",
    inputSchema: { type: "object", properties: {}, additionalProperties: true },
    execute: async (input) => {
      const { logInput } = input as unknown as { logInput: Parameters<typeof scribe>[0] };
      await scribe(logInput);
      return { ok: true };
    },
  });

  const roleCommon = { model: config.omegaModel };

  return createOmega({
    agents: [
      agent({
        ...roleCommon,
        id: "scout",
        name: "Scout",
        instructions:
          "Pick the next work item from disk via pick_next. Never ask a human. If the queue is empty, return null.",
        tools: [pickNext],
      }),
      agent({
        ...roleCommon,
        id: "builder",
        name: "Builder",
        instructions:
          "Hand the current item to Tirion via build_item. Do not judge the result. Report branch and files changed.",
        tools: [buildItem],
      }),
      agent({
        ...roleCommon,
        id: "gatekeeper",
        name: "Gatekeeper",
        instructions:
          "Run tests and the SonarQube gate via run_gate. Pass only when every check is green. This is the only path to main. When the queue is empty, watch main for regressions via watch_main.",
        tools: [runGate, watchMainTool],
      }),
      agent({
        ...roleCommon,
        id: "reviewer",
        name: "Reviewer",
        instructions:
          "Reject delete-only diffs, oversized diffs, and files outside the ticket scope via review_diff.",
        tools: [reviewDiff],
      }),
      agent({
        ...roleCommon,
        id: "integrator",
        name: "Integrator",
        instructions:
          "Push the branch, open a PR, and merge to main only when the SonarCloud PR gate is green via integrate_branch.",
        tools: [integrateBranchTool],
      }),
      agent({
        ...roleCommon,
        id: "scribe",
        name: "Scribe",
        instructions: "Append a timestamped log line after every step via write_log. Never skip a failure.",
        tools: [writeLog],
      }),
    ],
    defaultAgent: "scout",
  });
}

let appSingleton: OmegaApp | null = null;

/** The crew app. Built once per process so the Omega runtime and registry persist across phases. */
export function createCrewApp(): OmegaApp {
  if (!appSingleton) appSingleton = buildCrewApp();
  return appSingleton;
}

async function executeTool(app: OmegaApp, role: CrewRole, args: StepArgs): Promise<unknown> {
  const name = TOOL_BY_ROLE[role];
  const tool = app.tools.get(name);
  if (!tool) throw new Error(`crew tool not registered: ${name}`);
  // Dispatch through the registered Omega tool. The result is the phase output,
  // cast back to the role's typed result (it was JSON round-tripped on the way out).
  return tool.execute(args as never, EMPTY_CONTEXT) as unknown;
}

/**
 * Run one crew phase through the Omega app. The loop calls only this; it never
 * calls scout/builder/gatekeeper/reviewer/scribe directly.
 */
export async function runDeterministicStep(
  role: "scout",
  app: OmegaApp,
  args?: StepArgs,
): Promise<WorkItem | null>;
export async function runDeterministicStep(
  role: "builder",
  app: OmegaApp,
  args: StepArgs,
): Promise<BuildResult>;
export async function runDeterministicStep(
  role: "gatekeeper",
  app: OmegaApp,
  args: StepArgs,
): Promise<GateResult>;
export async function runDeterministicStep(
  role: "watch",
  app: OmegaApp,
  args: StepArgs,
): Promise<WatchResult>;
export async function runDeterministicStep(
  role: "reviewer",
  app: OmegaApp,
  args: StepArgs,
): Promise<ReviewResult>;
export async function runDeterministicStep(
  role: "integrator",
  app: OmegaApp,
  args: StepArgs,
): Promise<IntegrateResult>;
export async function runDeterministicStep(
  role: "scribe",
  app: OmegaApp,
  args: StepArgs,
): Promise<void>;
export async function runDeterministicStep(
  role: CrewRole,
  app: OmegaApp,
  args: StepArgs = {},
): Promise<unknown> {
  return executeTool(app, role, args);
}
