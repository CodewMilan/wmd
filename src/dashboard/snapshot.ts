import { readdir } from "node:fs/promises";
import { config } from "../config.ts";
import { loadAttempts, loadCursor, loadProgress } from "../orchestrator/checkpoint.ts";
import { loadQueue, loadTickets, ticketToWorkItem } from "../orchestrator/queue.ts";
import { readLogEvents } from "../orchestrator/log.ts";
import type { ItemStatus, LogEvent, Phase, WorkItem } from "../types.ts";

/** The five crew roles, in the order they hand off during one item. */
export const CREW_ROLES = ["scout", "builder", "gatekeeper", "reviewer", "integrator", "scribe"] as const;
export type CrewRole = (typeof CREW_ROLES)[number];

/** Which crew role owns a given phase (what the dashboard highlights as "active"). */
const PHASE_ROLE: Record<Phase, CrewRole | null> = {
  idle: null,
  picked: "scout",
  built: "builder",
  verifying: "gatekeeper",
  reviewing: "reviewer",
  integrating: "integrator",
  done: "scribe",
  failed: "scribe",
};

export interface AgentView {
  role: CrewRole;
  /** Whether this agent is the one currently working. */
  active: boolean;
  /** Most recent log line this agent produced in the current run. */
  lastMessage: string | null;
  lastItemId: string | null;
  lastAt: string | null;
  /** How many log lines this agent wrote in the current run. */
  actions: number;
}

export interface MergeView {
  itemId: string | null;
  prNumber: number | null;
  prUrl: string;
  mergeCommit: string | null;
  sonarStatus: string | null;
  ts: string;
}

export interface RunTiming {
  startedAt: string | null;
  lastEventAt: string | null;
}

export interface TicketView {
  id: string;
  title: string;
  status: ItemStatus;
  attempts: number;
}

export interface TimelineEntry {
  ts: string;
  agent: string;
  itemId: string | null;
  phase: string;
  attempt: number;
  message: string;
  prUrl?: string;
}

export interface DashboardSnapshot {
  generatedAt: string;
  runId: string | null;
  running: boolean;
  current: {
    itemId: string | null;
    phase: Phase;
    branch: string | null;
    attempt: number;
    updatedAt: string;
  };
  agents: AgentView[];
  tickets: TicketView[];
  counts: { total: number; done: number; failed: number; pending: number };
  timeline: TimelineEntry[];
  timing: RunTiming;
  lastMerge: MergeView | null;
}

function stringField(extra: LogEvent["extra"], key: string): string | null {
  const value = extra?.[key];
  return typeof value === "string" ? value : null;
}

/** The newest integrator line that carries a PR link (the last merge or gate result). */
function findLastMerge(events: LogEvent[]): MergeView | null {
  for (let i = events.length - 1; i >= 0; i--) {
    const e = events[i];
    const prUrl = stringField(e.extra, "prUrl");
    if (e.agent !== "integrator" || !prUrl) continue;
    const prNumber = e.extra?.prNumber;
    return {
      itemId: e.itemId,
      prNumber: typeof prNumber === "number" ? prNumber : null,
      prUrl,
      mergeCommit: stringField(e.extra, "mergeCommit"),
      sonarStatus: stringField(e.extra, "sonarStatus"),
      ts: e.ts,
    };
  }
  return null;
}

const RUN_PREFIX = /^run-\d{8}-\d{4}$/;

/** The newest real run id (ignores the temp run-test-* dirs tests create). */
async function latestRunId(): Promise<string | null> {
  try {
    const names = (await readdir(config.runsDir))
      .filter((name) => RUN_PREFIX.test(name))
      .sort();
    return names.at(-1) ?? null;
  } catch {
    return null;
  }
}

/** True when the cursor was updated within the last 90 seconds (a live run). */
function looksRunning(updatedAt: string): boolean {
  const t = Date.parse(updatedAt);
  if (Number.isNaN(t)) return false;
  return Date.now() - t < 90_000;
}

export async function buildSnapshot(): Promise<DashboardSnapshot> {
  const cursor = await loadCursor("none");
  const runId = cursor.runId !== "none" ? cursor.runId : await latestRunId();
  const progress = await loadProgress();
  const attempts = await loadAttempts();
  const events = runId ? await readLogEvents(runId) : [];

  // Prefer the seeded queue; when it is empty (no run in progress) fall back to
  // the ticket files so the backlog is always visible on the dashboard.
  let backlog: WorkItem[] = (await loadQueue()).items;
  if (backlog.length === 0) {
    try {
      backlog = (await loadTickets()).map(ticketToWorkItem);
    } catch {
      backlog = [];
    }
  }

  // Per-agent latest activity from the run log.
  const latestByAgent = new Map<string, LogEvent>();
  const actionsByAgent = new Map<string, number>();
  for (const e of events) {
    latestByAgent.set(e.agent, e);
    actionsByAgent.set(e.agent, (actionsByAgent.get(e.agent) ?? 0) + 1);
  }

  const activeRole = PHASE_ROLE[cursor.phase];
  const running = looksRunning(cursor.updatedAt) && cursor.phase !== "idle";

  const agents: AgentView[] = CREW_ROLES.map((role) => {
    const last = latestByAgent.get(role);
    return {
      role,
      active: running && activeRole === role,
      lastMessage: last?.message ?? null,
      lastItemId: last?.itemId ?? null,
      lastAt: last?.ts ?? null,
      actions: actionsByAgent.get(role) ?? 0,
    };
  });

  const tickets: TicketView[] = backlog.map((item) => ({
    id: item.id,
    title: item.title,
    status: progress.items[item.id] ?? "pending",
    attempts: attempts.items[item.id] ?? 0,
  }));

  const counts = {
    total: tickets.length,
    done: tickets.filter((t) => t.status === "done").length,
    failed: tickets.filter((t) => t.status === "failed").length,
    pending: tickets.filter((t) => t.status !== "done" && t.status !== "failed").length,
  };

  const timeline: TimelineEntry[] = events
    .slice(-40)
    .reverse()
    .map((e) => ({
      ts: e.ts,
      agent: e.agent,
      itemId: e.itemId,
      phase: e.phase,
      attempt: e.attempt,
      message: e.message,
      prUrl: stringField(e.extra, "prUrl") ?? undefined,
    }));

  return {
    generatedAt: new Date().toISOString(),
    runId,
    running,
    current: {
      itemId: cursor.itemId,
      phase: cursor.phase,
      branch: cursor.branch,
      attempt: cursor.attempt,
      updatedAt: cursor.updatedAt,
    },
    agents,
    tickets,
    counts,
    timeline,
    timing: {
      startedAt: events[0]?.ts ?? null,
      lastEventAt: events.at(-1)?.ts ?? null,
    },
    lastMerge: findLastMerge(events),
  };
}
