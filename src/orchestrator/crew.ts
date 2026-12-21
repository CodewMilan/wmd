import { agent, createOmega, tool } from "@future-agi/omega-core";
import { config } from "../config.ts";
import { builder } from "./agents/builder.ts";
import { gatekeeper } from "./agents/gatekeeper.ts";
import { reviewer } from "./agents/reviewer.ts";
import { scout } from "./agents/scout.ts";
import { scribe } from "./agents/scribe.ts";
import type { WorkItem } from "../types.ts";

export const scoutAgent = agent({
  id: "scout",
  name: "Scout",
  instructions:
    "Pick the next work item from disk. Never ask a human. If the queue is empty, say so.",
  model: config.omegaModel,
  tools: [],
});

export const builderAgent = agent({
  id: "builder",
  name: "Builder",
  instructions:
    "Hand the current item to Tirion. Do not judge the result. Report the branch and files changed.",
  model: config.omegaModel,
  tools: [],
});

export const gatekeeperAgent = agent({
  id: "gatekeeper",
  name: "Gatekeeper",
  instructions:
    "Run tests and the SonarQube gate. Pass only when every check is green. This is the only path to main.",
  model: config.omegaModel,
  tools: [],
});

export const reviewerAgent = agent({
  id: "reviewer",
  name: "Reviewer",
  instructions:
    "Reject delete-only diffs, oversized diffs, and files outside the ticket scope.",
  model: config.omegaModel,
  tools: [],
});

export const scribeAgent = agent({
  id: "scribe",
  name: "Scribe",
  instructions: "Append a timestamped log line after every step. Never skip a failure.",
  model: config.omegaModel,
  tools: [],
});

export function createCrewApp() {
  const pickNext = tool({
    name: "pick_next",
    description: "Read disk state and return the next pending work item.",
    inputSchema: {},
    execute: async () => {
      const item = await scout();
      return item ? { ...item } : null;
    },
  });

  const buildItem = tool({
    name: "build_item",
    description: "Invoke Tirion for the current item on a deterministic branch.",
    inputSchema: { itemId: "string", attempt: "number" },
    execute: async ({ itemId, attempt }: { itemId: string; attempt: number }) => {
      const item = await scout();
      if (!item || item.id !== itemId) return { ok: false, reason: "item mismatch" };
      const result = await builder(item, attempt);
      return { ...result };
    },
  });

  return createOmega({
    agents: [scoutAgent, builderAgent, gatekeeperAgent, reviewerAgent, scribeAgent],
    tools: [pickNext, buildItem],
    defaultAgent: "scout",
  });
}

export async function runDeterministicStep(
  role: "scout" | "builder" | "gatekeeper" | "reviewer" | "scribe",
  item: WorkItem | null,
  attempt: number,
  filesChanged: string[] = [],
) {
  switch (role) {
    case "scout":
      return scout();
    case "builder":
      if (!item) throw new Error("builder needs an item");
      return builder(item, attempt);
    case "gatekeeper":
      if (!item) throw new Error("gatekeeper needs an item");
      return gatekeeper(item);
    case "reviewer":
      if (!item) throw new Error("reviewer needs an item");
      return reviewer(item, filesChanged);
    case "scribe":
      return scribe({
        runId: "adhoc",
        itemId: item?.id ?? null,
        phase: "log",
        attempt,
        agent: "scribe",
        message: "manual scribe call",
      });
  }
}
