import { join } from "node:path";
import { config, nowIso } from "../config.ts";
import { readJson, writeJsonAtomic } from "../fs/atomic.ts";
import type { AttemptsFile, Cursor, ItemStatus, Phase, ProgressFile } from "../types.ts";

const cursorPath = () => join(config.stateDir, "cursor.json");
const progressPath = () => join(config.stateDir, "progress.json");
const attemptsPath = () => join(config.stateDir, "attempts.json");

export function emptyCursor(runId: string): Cursor {
  return {
    runId,
    itemId: null,
    phase: "idle",
    branch: null,
    attempt: 0,
    filesChanged: [],
    updatedAt: nowIso(),
  };
}

export async function loadCursor(runId: string): Promise<Cursor> {
  return readJson<Cursor>(cursorPath(), emptyCursor(runId));
}

export async function saveCursor(cursor: Cursor): Promise<Cursor> {
  const next = { ...cursor, updatedAt: nowIso() };
  await writeJsonAtomic(cursorPath(), next);
  return next;
}

export async function loadProgress(): Promise<ProgressFile> {
  return readJson<ProgressFile>(progressPath(), { items: {} });
}

export async function setProgress(itemId: string, status: ItemStatus): Promise<ProgressFile> {
  const progress = await loadProgress();
  progress.items[itemId] = status;
  await writeJsonAtomic(progressPath(), progress);
  return progress;
}

export async function loadAttempts(): Promise<AttemptsFile> {
  return readJson<AttemptsFile>(attemptsPath(), { items: {} });
}

export async function bumpAttempt(itemId: string): Promise<number> {
  const attempts = await loadAttempts();
  const next = (attempts.items[itemId] ?? 0) + 1;
  attempts.items[itemId] = next;
  await writeJsonAtomic(attemptsPath(), attempts);
  return next;
}

export function isTerminal(phase: Phase): boolean {
  return phase === "done" || phase === "failed" || phase === "idle";
}

export function branchName(itemId: string, attempt: number): string {
  return `moonlighter/${itemId}-attempt-${attempt}`;
}
