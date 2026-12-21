import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { config } from "../config.ts";
import { loadProgress } from "../orchestrator/checkpoint.ts";
import { runDir } from "../orchestrator/log.ts";
import type { LogEvent } from "../types.ts";

async function readLog(runId: string): Promise<LogEvent[]> {
  try {
    const raw = await readFile(join(runDir(runId), "log.jsonl"), "utf8");
    return raw
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as LogEvent);
  } catch {
    return [];
  }
}

export async function writeMorningReport(runId: string): Promise<string> {
  const events = await readLog(runId);
  const progress = await loadProgress();
  const done = Object.entries(progress.items).filter(([, status]) => status === "done");
  const failed = Object.entries(progress.items).filter(([, status]) => status === "failed");
  const start = events[0]?.ts ?? "unknown";
  const end = events.at(-1)?.ts ?? "unknown";
  const restarts = events.filter((event) => event.phase === "resume").length;

  const shippedRows = done
    .map(([id]) => `| ${id} | shipped | see branch moonlighter/${id}-attempt-* |`)
    .join("\n");
  const failedRows = failed
    .map(([id]) => `- **${id}** — failed after retries; see the run log.`)
    .join("\n");

  const markdown = `# Moonlighter — Morning Report
**Run:** ${runId}
**Window:** ${start} → ${end}
**Restarts survived:** ${restarts}
**Spend cap:** $${config.spendCapUsd.toFixed(2)}

## Headline
Built **${done.length}** items, **${failed.length}** failed.

## Shipped (${done.length})
| Item | What | PR |
|------|------|----|
${shippedRows || "| — | none | — |"}

## Failed (${failed.length}) — honest
${failedRows || "- none"}

## Notes
Report assembled from \`runs/${runId}/log.jsonl\`. Failures are listed on purpose.
`;

  const path = join(runDir(runId), "summary.md");
  await writeFile(path, markdown, "utf8");
  return path;
}
