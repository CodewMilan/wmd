import { setTimeout as sleep } from "node:timers/promises";
import { config, runIdFrom } from "../config.ts";
import { writeMorningReport } from "../report/morning.ts";
import { readLogEvents } from "./log.ts";
import type { Cursor, WorkItem } from "../types.ts";
import { listChangedFiles } from "../tirion/invoke.ts";
import { createCrewApp, runDeterministicStep } from "./crew.ts";
import {
  branchName,
  bumpAttempt,
  isTerminal,
  loadCursor,
  loadProgress,
  saveCursor,
  setProgress,
} from "./checkpoint.ts";
import { loadQueue, seedQueueFromTickets } from "./queue.ts";

type Crew = ReturnType<typeof createCrewApp>;

async function checkpoint(cursor: Cursor, phase: Cursor["phase"], extra: Partial<Cursor> = {}) {
  return saveCursor({ ...cursor, ...extra, phase });
}

async function log(
  crew: Crew,
  input: {
    runId: string;
    itemId: string | null;
    phase: string;
    attempt: number;
    agent: string;
    message: string;
    extra?: Record<string, unknown>;
  },
): Promise<void> {
  await runDeterministicStep("scribe", crew, { logInput: input });
}

async function finishItem(
  crew: Crew,
  cursor: Cursor,
  item: WorkItem,
  phase: "done" | "failed",
  message: string,
): Promise<Cursor> {
  await setProgress(item.id, phase);
  const next = await checkpoint(cursor, phase, { itemId: item.id });
  await log(crew, {
    runId: cursor.runId,
    itemId: item.id,
    phase,
    attempt: cursor.attempt,
    agent: "scribe",
    message,
  });
  return next;
}

async function processItem(
  crew: Crew,
  cursor: Cursor,
  item: WorkItem,
  resumePhase: Cursor["phase"],
): Promise<Cursor> {
  let current = cursor;
  const startPhase = resumePhase === "idle" || isTerminal(resumePhase) ? "picked" : resumePhase;

  // Resume directly in the integrate phase: the PR step is idempotent (reuses
  // an already-open PR for the branch), so re-running it is safe.
  if (startPhase === "integrating") {
    return integrateItem(crew, current, item);
  }

  if (startPhase === "picked") {
    await setProgress(item.id, "picked");
    current = await checkpoint(current, "picked", {
      itemId: item.id,
      branch: branchName(item.id, current.attempt || 1),
    });
    await log(crew, {
      runId: current.runId,
      itemId: item.id,
      phase: "picked",
      attempt: current.attempt,
      agent: "scout",
      message: `picked ${item.id}: ${item.title}`,
    });
  }

  let filesChanged: string[] = [];

  if (startPhase === "picked" || startPhase === "built") {
    if (startPhase !== "picked") {
      filesChanged = current.filesChanged.length ? current.filesChanged : await listChangedFiles();
    }
    if (startPhase === "picked") {
      const attempt = current.attempt > 0 ? current.attempt : await bumpAttempt(item.id);
      current = await checkpoint(current, "picked", {
        attempt,
        branch: branchName(item.id, attempt),
      });
      const built = await runDeterministicStep("builder", crew, { item, attempt });
      filesChanged = built.filesChanged;
      if (!built.ok) {
        await log(crew, {
          runId: current.runId,
          itemId: item.id,
          phase: "built",
          attempt,
          agent: "builder",
          message: built.reason ?? "build failed",
        });
        if (attempt >= config.maxAttempts) {
          return finishItem(crew, current, item, "failed", `failed: ${built.reason ?? "build failed"}`);
        }
        current = await checkpoint(current, "picked", { attempt: attempt + 1 });
        return processItem(crew, current, item, "picked");
      }
      current = await checkpoint(current, "built", { branch: built.branch, filesChanged });
      await setProgress(item.id, "built");
      await log(crew, {
        runId: current.runId,
        itemId: item.id,
        phase: "built",
        attempt,
        agent: "builder",
        message: `built ${item.id} on ${built.branch}`,
        extra: { filesChanged },
      });
    }
  }

  if (filesChanged.length === 0) {
    filesChanged = current.filesChanged.length ? current.filesChanged : await listChangedFiles();
  }

  current = await checkpoint(current, "verifying");
  const gate = await runDeterministicStep("gatekeeper", crew, { item });
  await log(crew, {
    runId: current.runId,
    itemId: item.id,
    phase: "verifying",
    attempt: current.attempt,
    agent: "gatekeeper",
    message: gate.reason,
  });
  if (!gate.ok) {
    if (current.attempt >= config.maxAttempts) {
      return finishItem(crew, current, item, "failed", `failed: ${gate.reason}`);
    }
    current = await checkpoint(current, "picked", { attempt: current.attempt + 1 });
    await bumpAttempt(item.id);
    return processItem(crew, current, item, "picked");
  }

  current = await checkpoint(current, "reviewing");
  const review = await runDeterministicStep("reviewer", crew, { item, filesChanged });
  await log(crew, {
    runId: current.runId,
    itemId: item.id,
    phase: "reviewing",
    attempt: current.attempt,
    agent: "reviewer",
    message: review.reason,
    extra: { filesTouched: review.filesTouched },
  });
  if (!review.ok) {
    if (current.attempt >= config.maxAttempts) {
      return finishItem(crew, current, item, "failed", `failed: ${review.reason}`);
    }
    current = await checkpoint(current, "picked", { attempt: current.attempt + 1 });
    await bumpAttempt(item.id);
    return processItem(crew, current, item, "picked");
  }

  return integrateItem(crew, current, item);
}

async function integrateItem(crew: Crew, cursor: Cursor, item: WorkItem): Promise<Cursor> {
  let current = await checkpoint(cursor, "integrating");
  const branch = current.branch ?? branchName(item.id, current.attempt || 1);
  const result = await runDeterministicStep("integrator", crew, { item, branch });
  await log(crew, {
    runId: current.runId,
    itemId: item.id,
    phase: "integrating",
    attempt: current.attempt,
    agent: "integrator",
    message: result.reason,
    extra: {
      prNumber: result.prNumber,
      prUrl: result.prUrl,
      mergeCommit: result.mergeCommit,
      sonarStatus: result.sonarStatus,
    },
  });

  if (!result.ok) {
    // Red gate (or push/PR failure): no merge. Retry if attempts remain,
    // otherwise fail the item with the reason (surfaced in the morning report).
    if (current.attempt >= config.maxAttempts) {
      return finishItem(crew, current, item, "failed", `failed: ${result.reason}`);
    }
    current = await checkpoint(current, "picked", { attempt: current.attempt + 1 });
    await bumpAttempt(item.id);
    return processItem(crew, current, item, "picked");
  }

  const prRef = result.prNumber ? ` via PR #${result.prNumber}` : "";
  return finishItem(crew, current, item, "done", `done ${item.id}${prRef} (${result.reason})`);
}

async function runStartedAt(runId: string): Promise<number> {
  const first = (await readLogEvents(runId))[0];
  const parsed = first ? Date.parse(first.ts) : Number.NaN;
  return Number.isFinite(parsed) ? parsed : Date.now();
}

async function watchPass(crew: Crew, runId: string): Promise<void> {
  const events = await readLogEvents(runId);
  const pass = events.filter((event) => event.phase === "watch").length + 1;
  const queue = await loadQueue();
  const progress = await loadProgress();
  const shippedAcceptance = queue.items
    .filter((item) => progress.items[item.id] === "done")
    .flatMap((item) => item.acceptanceTests);
  const result = await runDeterministicStep("watch", crew, { shippedAcceptance });
  await log(crew, {
    runId,
    itemId: null,
    phase: "watch",
    attempt: pass,
    agent: "gatekeeper",
    message: `watch #${pass}: ${result.reason}`,
    extra: { ...result.extra, ok: result.ok },
  });
}

export async function runLoop(options: { resume?: boolean } = {}): Promise<string> {
  const crew = createCrewApp();
  await seedQueueFromTickets();
  const existing = await loadCursor(runIdFrom());
  const runId = options.resume && existing.runId ? existing.runId : runIdFrom();
  let cursor = options.resume ? existing : await saveCursor({
    runId,
    itemId: null,
    phase: "idle",
    branch: null,
    attempt: 0,
    filesChanged: [],
    updatedAt: existing.updatedAt,
  });

  if (options.resume) {
    await log(crew, {
      runId,
      itemId: cursor.itemId,
      phase: "resume",
      attempt: cursor.attempt,
      agent: "scribe",
      message: `resumed at phase ${cursor.phase}`,
    });
  } else {
    await log(crew, {
      runId,
      itemId: null,
      phase: "start",
      attempt: 0,
      agent: "scribe",
      message: config.dryRun ? "run started in dry-run mode" : "run started",
    });
  }

  const runStartMs = await runStartedAt(runId);
  while (true) {
    if (config.maxRunMs > 0 && Date.now() - runStartMs >= config.maxRunMs) break;
    const item = await runDeterministicStep("scout", crew);
    if (!item) {
      const remaining = runStartMs + config.minRunMs - Date.now();
      if (config.dryRun || remaining <= 0) break;
      cursor = await saveCursor({ ...cursor, itemId: null, phase: "idle", branch: null, attempt: 0, filesChanged: [] });
      await watchPass(crew, runId);
      await sleep(Math.min(config.watchIntervalMs, Math.max(remaining, 0)));
      options.resume = false;
      continue;
    }

    if (options.resume && cursor.itemId === item.id && !isTerminal(cursor.phase)) {
      cursor = await processItem(crew, cursor, item, cursor.phase);
    } else {
      cursor = await saveCursor({
        ...cursor,
        runId,
        itemId: item.id,
        phase: "idle",
        branch: null,
        attempt: 0,
        filesChanged: [],
      });
      cursor = await processItem(crew, cursor, item, "picked");
    }
    options.resume = false;
  }

  cursor = await saveCursor({ ...cursor, itemId: null, phase: "idle", branch: null, attempt: 0, filesChanged: [] });
  await log(crew, {
    runId,
    itemId: null,
    phase: "complete",
    attempt: 0,
    agent: "scribe",
    message: "queue empty",
  });
  await writeMorningReport(runId);
  return runId;
}
