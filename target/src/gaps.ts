import { clock, formatDuration } from "./format.ts";
import { listShifts, nowIso, type Shift } from "./store.ts";

function longestGap(shift: Shift): { ms: number; from: string; to: string } {
  const entries = [shift.startedAt, ...shift.notes.map((n) => n.at), shift.endedAt ?? nowIso()];
  let best = 0;
  let bestMs = -1;
  for (let i = 1; i < entries.length; i++) {
    const gap = new Date(entries[i]).getTime() - new Date(entries[i - 1]).getTime();
    if (gap > bestMs) {
      best = i;
      bestMs = gap;
    }
  }
  return { ms: bestMs, from: entries[best - 1], to: entries[best] };
}

export function runGaps(args: string[] = []): number {
  const shifts = listShifts();
  const latest = shifts[shifts.length - 1];
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  if (args.includes("--all")) {
    for (const shift of shifts) {
      const gap = longestGap(shift);
      process.stdout.write(
        `${shift.id}  ${formatDuration(gap.ms)} (${clock(gap.from)}-${clock(gap.to)})\n`,
      );
    }
    return 0;
  }
  const { ms, from, to } = longestGap(latest);
  if (args.includes("--json")) {
    const minutes = Math.floor(ms / 60000);
    process.stdout.write(`${JSON.stringify({ minutes, from, to })}\n`);
    return 0;
  }
  process.stdout.write(`longest quiet stretch: ${formatDuration(ms)} (${clock(from)}-${clock(to)})\n`);
  return 0;
}
