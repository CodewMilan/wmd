import { clock, formatDuration } from "./format.ts";
import { readPositiveIntFlag } from "./positive-int.ts";
import { listShifts, nowIso } from "./store.ts";

export function runQuiet(args: string[] = []): number {
  const min = readPositiveIntFlag(args, "--min", "min");
  if (min === undefined) {
    process.stderr.write("min must be a positive integer\n");
    return 2;
  }
  if (min === null) return 2;
  const latest = listShifts().at(-1);
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const entries = [latest.startedAt, ...latest.notes.map((n) => n.at), latest.endedAt ?? nowIso()];
  const lines: string[] = [];
  for (let i = 1; i < entries.length; i++) {
    const gap = new Date(entries[i]).getTime() - new Date(entries[i - 1]).getTime();
    if (gap >= min * 60_000) lines.push(`${clock(entries[i - 1])}-${clock(entries[i])}  ${formatDuration(gap)}`);
  }
  process.stdout.write(lines.length === 0 ? "no quiet stretches\n" : `${lines.join("\n")}\n`);
  return 0;
}
