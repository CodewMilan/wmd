import { formatDuration, plural } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

export function runDaily(_args: string[] = []): number {
  const shifts = listShifts();
  if (shifts.length === 0) {
    process.stdout.write("no shifts yet\n");
    return 0;
  }
  const now = new Date(nowIso()).getTime();
  const days = new Map<string, { shifts: number; notes: number; ms: number }>();
  for (const shift of shifts) {
    const start = new Date(shift.startedAt).getTime();
    const end = shift.endedAt === null ? now : new Date(shift.endedAt).getTime();
    const date = new Date(shift.startedAt).toISOString().slice(0, 10);
    const day = days.get(date) ?? { shifts: 0, notes: 0, ms: 0 };
    day.shifts += 1;
    day.notes += shift.notes.length;
    day.ms += Math.max(0, end - start);
    days.set(date, day);
  }
  let out = "";
  for (const date of [...days.keys()].sort()) {
    const day = days.get(date)!;
    out += `${date}  ${plural(day.shifts, "shift")}  ${plural(day.notes, "note")}  ${formatDuration(day.ms)}\n`;
  }
  process.stdout.write(out);
  return 0;
}
