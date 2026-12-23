import { formatDuration, plural } from "./format.ts";
import { nowIso, openShift } from "./store.ts";

export function runStatus(): number {
  const shift = openShift();
  if (!shift) {
    process.stdout.write("no open shift\n");
    return 0;
  }
  const elapsed = new Date(nowIso()).getTime() - new Date(shift.startedAt).getTime();
  process.stdout.write(
    `shift ${shift.id} · open · ${plural(shift.notes.length, "note")} · ${formatDuration(elapsed)}\n`,
  );
  return 0;
}
