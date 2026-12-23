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
    const date = new Date(shift.startedAt).toISOString().slice(0, 10);
    const day = days.get(date) ?? { shifts: 0, notes: 0, ms: 0 };
    const end = shift.endedAt === null ? now : new Date(shift.endedAt).getTime();
    day.shifts += 1;
    day.notes += shift.notes.length;
    day.ms += Math.max(0, end - new Date(shift.startedAt).getTime());
    days.set(date, day);
  }
  const lines = [...days.keys()]
    .sort()
    .map((date) => {
      const d = days.get(date)!;
      return `${date}  ${plural(d.shifts, "shift")}  ${plural(d.notes, "note")}  ${formatDuration(d.ms)}\n`;
    });
  process.stdout.write(lines.join(""));
  return 0;
}
