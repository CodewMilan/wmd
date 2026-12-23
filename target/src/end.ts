import { formatDuration, plural } from "./format.ts";
import { nowIso, openShift, saveShift } from "./store.ts";

export function runEnd(): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const now = nowIso();
  shift.endedAt = now;
  saveShift(shift);
  const elapsed = new Date(now).getTime() - new Date(shift.startedAt).getTime();
  process.stdout.write(
    `ended ${shift.id} · ${plural(shift.notes.length, "note")} · ${formatDuration(elapsed)}\n`,
  );
  return 0;
}
