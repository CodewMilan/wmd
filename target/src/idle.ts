import { formatDuration } from "./format.ts";
import { nowIso, openShift } from "./store.ts";

export function runIdle(_args: string[] = []): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const now = new Date(nowIso()).getTime();
  const latest = shift.notes.reduce<string | null>((best, n) => (best === null || n.at > best ? n.at : best), null);
  const text =
    latest === null
      ? `no notes yet, shift open ${formatDuration(now - new Date(shift.startedAt).getTime())}`
      : `last note ${formatDuration(now - new Date(latest).getTime())} ago`;
  process.stdout.write(`${text}\n`);
  return 0;
}
