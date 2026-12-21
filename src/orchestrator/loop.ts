import { config, runIdFrom } from "../config.ts";
import { writeMorningReport } from "../report/morning.ts";
import type { Cursor, WorkItem } from "../types.ts";
import { listChangedFiles } from "../tirion/invoke.ts";
import { builder } from "./agents/builder.ts";
import { gatekeeper } from "./agents/gatekeeper.ts";
import { reviewer } from "./agents/reviewer.ts";
import { scout } from "./agents/scout.ts";
import { scribe } from "./agents/scribe.ts";
import {
  branchName,
  bumpAttempt,
  isTerminal,
  loadCursor,
  saveCursor,
  setProgress,
} from "./checkpoint.ts";
import { seedQueueFromTickets } from "./queue.ts";

async function checkpoint(cursor: Cursor, phase: Cursor["phase"], extra: Partial<Cursor> = {}) {
  return saveCursor({ ...cursor, ...extra, phase });
}

async function finishItem(
  cursor: Cursor,
  item: WorkItem,
  phase: "done" | "failed",
  message: string,
): Promise<Cursor> {
  await setProgress(item.id, phase);
  const next = await checkpoint(cursor, phase, { itemId: item.id });
  await scribe({
    runId: cursor.runId,
    itemId: item.id,
    phase,
    attempt: cursor.attempt,
    agent: "scribe",
    message,
  });
  return next;
}

async function processItem(cursor: Cursor, item: WorkItem, resumePhase: Cursor["phase"]): Promise<Cursor> {
  let current = cursor;
  const startPhase = resumePhase === "idle" || isTerminal(resumePhase) ? "picked" : resumePhase;

  if (startPhase === "picked") {
    await setProgress(item.id, "picked");
    current = await checkpoint(current, "picked", {
      itemId: item.id,
      branch: branchName(item.id, current.attempt || 1),
    });
    await scribe({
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
      const built = await builder(item, attempt);
      filesChanged = built.filesChanged;
      if (!built.ok) {
        await scribe({
          runId: current.runId,
          itemId: item.id,
          phase: "built",
          attempt,
          agent: "builder",
          message: built.reason ?? "build failed",
        });
        if (attempt >= config.maxAttempts) {
          return finishItem(current, item, "failed", `failed: ${built.reason ?? "build failed"}`);
        }
        current = await checkpoint(current, "picked", { attempt: attempt + 1 });
        return processItem(current, item, "picked");
      }
      current = await checkpoint(current, "built", { branch: built.branch, filesChanged });
      await setProgress(item.id, "built");
      await scribe({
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
  const gate = await gatekeeper(item);
  await scribe({
    runId: current.runId,
    itemId: item.id,
    phase: "verifying",
    attempt: current.attempt,
    agent: "gatekeeper",
    message: gate.reason,
  });
  if (!gate.ok) {
    if (current.attempt >= config.maxAttempts) {
      return finishItem(current, item, "failed", `failed: ${gate.reason}`);
    }
    current = await checkpoint(current, "picked", { attempt: current.attempt + 1 });
    await bumpAttempt(item.id);
    return processItem(current, item, "picked");
  }

  current = await checkpoint(current, "reviewing");
  const review = await reviewer(item, filesChanged);
  await scribe({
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
      return finishItem(current, item, "failed", `failed: ${review.reason}`);
    }
    current = await checkpoint(current, "picked", { attempt: current.attempt + 1 });
    await bumpAttempt(item.id);
    return processItem(current, item, "picked");
  }

  return finishItem(current, item, "done", `done ${item.id}`);
}

export async function runLoop(options: { resume?: boolean } = {}): Promise<string> {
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
    await scribe({
      runId,
      itemId: cursor.itemId,
      phase: "resume",
      attempt: cursor.attempt,
      agent: "scribe",
      message: `resumed at phase ${cursor.phase}`,
    });
  } else {
    await scribe({
      runId,
      itemId: null,
      phase: "start",
      attempt: 0,
      agent: "scribe",
      message: config.dryRun ? "run started in dry-run mode" : "run started",
    });
  }

  while (true) {
    const item = await scout();
    if (!item) break;

    if (options.resume && cursor.itemId === item.id && !isTerminal(cursor.phase)) {
      cursor = await processItem(cursor, item, cursor.phase);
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
      cursor = await processItem(cursor, item, "picked");
    }
    options.resume = false;
  }

  cursor = await saveCursor({ ...cursor, itemId: null, phase: "idle", branch: null, attempt: 0, filesChanged: [] });
  await scribe({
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
