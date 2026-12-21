import { appendLog } from "../log.ts";

export async function scribe(input: {
  runId: string;
  itemId: string | null;
  phase: string;
  attempt: number;
  agent: string;
  message: string;
  extra?: Record<string, unknown>;
}): Promise<void> {
  await appendLog(input);
}
