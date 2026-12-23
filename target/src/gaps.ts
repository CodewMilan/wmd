import { clock, formatDuration } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

export function runGaps(args: string[] = []): number {
  const shifts = listShifts();
  const latest = shifts[shifts.length - 1];
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const entries = [latest.startedAt, ...latest.notes.map((n) => n.at), latest.endedAt ?? nowIso()];
  let best = 0;
  let bestMs = -1;
  for (let i = 1; i < entries.length; i++) {
    const gap = new Date(entries[i]).getTime() - new Date(entries[i - 1]).getTime();
    if (gap > bestMs) {
      best = i;
      bestMs = gap;
    }
  }
  if (args.includes("--json")) {
    const minutes = Math.floor(bestMs / 60000);
    process.stdout.write(
      `${JSON.stringify({ minutes, from: entries[best - 1], to: entries[best] })}\n`,
    );
    return 0;
  }
  process.stdout.write(
    `longest quiet stretch: ${formatDuration(bestMs)} (${clock(entries[best - 1])}-${clock(entries[best])})\n`,
  );
  return 0;
}
