import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { config, nowIso } from "../config.ts";
import { appendLine, ensureDir } from "../fs/atomic.ts";
import type { LogEvent } from "../types.ts";

export function runDir(runId: string): string {
  return join(config.runsDir, runId);
}

export function logPath(runId: string): string {
  return join(runDir(runId), "log.jsonl");
}

/**
 * Identity for dedupe: a replayed phase (after a mid-item kill + resume) must
 * not be counted twice. Phase-progress events are keyed by itemId+phase+attempt.
 * Lifecycle markers without an item (start/resume/complete) are deduped on
 * phase+attempt so a drained queue cannot log "complete" twice, while each
 * distinct resume still records once.
 */
function eventKey(event: Omit<LogEvent, "ts">): string {
  return `${event.itemId ?? "-"}|${event.phase}|${event.attempt}`;
}

export async function readLogEvents(runId: string): Promise<LogEvent[]> {
  try {
    const raw = await readFile(logPath(runId), "utf8");
    return raw
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as LogEvent);
  } catch {
    return [];
  }
}

export async function appendLog(event: Omit<LogEvent, "ts">): Promise<LogEvent> {
  const full: LogEvent = { ts: nowIso(), ...event };
  await ensureDir(runDir(event.runId));

  // "resume" is the one marker we always want, once per actual resume, so it is
  // keyed with its own timestamp-independent identity below. Every other event
  // dedupes by itemId+phase+attempt so replays after a kill do not double-count.
  if (event.phase !== "resume") {
    const existing = await readLogEvents(event.runId);
    const key = eventKey(event);
    if (existing.some((prior) => eventKey(prior) === key)) {
      return full;
    }
  }

  await appendLine(logPath(event.runId), JSON.stringify(full));
  return full;
}
