import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { readLogEvents, runDir } from "../orchestrator/log.ts";
import { loadQueue } from "../orchestrator/queue.ts";
import type { LogEvent } from "../types.ts";

function stringField(event: LogEvent | undefined, key: string): string | undefined {
  const value = event?.extra?.[key];
  return typeof value === "string" || typeof value === "number" ? String(value) : undefined;
}

function duration(startIso: string, endIso: string): string {
  const ms = Date.parse(endIso) - Date.parse(startIso);
  if (!Number.isFinite(ms) || ms < 0) return "unknown";
  const minutes = Math.floor(ms / 60_000);
  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`;
}

function lastFor(events: LogEvent[], itemId: string, phase: string): LogEvent | undefined {
  return events.filter((event) => event.itemId === itemId && event.phase === phase).at(-1);
}

/**
 * The morning report for one run, built only from that run's log, so it can
 * never claim work another run did. Failures and red watch passes are listed.
 */
export async function buildMorningReport(runId: string): Promise<string> {
  const events = await readLogEvents(runId);
  const titles = new Map((await loadQueue()).items.map((item) => [item.id, item.title]));
  const start = events[0]?.ts ?? "unknown";
  const end = events.at(-1)?.ts ?? "unknown";
  const restarts = events.filter((event) => event.phase === "resume").length;

  const done = events.filter((event) => event.phase === "done" && event.itemId);
  const failed = events.filter((event) => event.phase === "failed" && event.itemId);
  const watches = events.filter((event) => event.phase === "watch");
  const redWatches = watches.filter((event) => event.extra?.ok === false);
  const lastWatch = watches.at(-1);
  const attempted = new Set(events.filter((event) => event.itemId).map((event) => event.itemId)).size;

  const shippedRows = done.map((event) => {
    const id = event.itemId ?? "?";
    const merge = lastFor(events, id, "integrating");
    const pr = stringField(merge, "prUrl");
    const prCell = pr ? `[#${stringField(merge, "prNumber") ?? "PR"}](${pr})` : "—";
    const commit = stringField(merge, "mergeCommit")?.slice(0, 7) ?? "—";
    return `| ${id} | ${titles.get(id) ?? ""} | ${prCell} | \`${commit}\` | ${event.attempt} | ${stringField(merge, "sonarStatus") ?? "—"} |`;
  });

  const failedRows = failed.map(
    (event) => `- **${event.itemId}** ${titles.get(event.itemId ?? "") ?? ""}: ${event.message.replace(/^failed:\s*/, "").split("\n")[0]}`,
  );

  const lastCheck = lastWatch ? `Last check on main: ${lastWatch.message.replace(/^watch #\d+: /, "")}.` : "";

  const needsYou = [
    ...failed.map((event) => `- ${event.itemId} did not ship. Sharpen the ticket or look at the last attempt branch.`),
    ...redWatches.map((event) => `- ${event.ts}: ${event.message}`),
  ];

  return `# Moonlighter morning report

**Run:** ${runId}
**Window:** ${start} → ${end} (${duration(start, end)})
**Restarts survived:** ${restarts}

## Headline
Shipped **${done.length}** of ${attempted} tickets attempted, **${failed.length}** failed.
${lastCheck}

## Shipped (${done.length})
| Ticket | What | PR | Merge | Attempts | Sonar |
|---|---|---|---|---|---|
${shippedRows.join("\n") || "| — | nothing shipped | — | — | — | — |"}

## Failed (${failed.length})
${failedRows.join("\n") || "- none"}

## Watch on main
${watches.length} checks after the queue emptied, ${redWatches.length} found a problem.

## Needs you
${needsYou.join("\n") || "- nothing"}

Built from \`runs/${runId}/log.jsonl\`.
`;
}

export async function writeMorningReport(runId: string): Promise<string> {
  const path = join(runDir(runId), "summary.md");
  await writeFile(path, await buildMorningReport(runId), "utf8");
  return path;
}
