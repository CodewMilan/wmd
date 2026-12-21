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

export async function appendLog(event: Omit<LogEvent, "ts">): Promise<LogEvent> {
  const full: LogEvent = { ts: nowIso(), ...event };
  await ensureDir(runDir(event.runId));
  await appendLine(logPath(event.runId), JSON.stringify(full));
  return full;
}
