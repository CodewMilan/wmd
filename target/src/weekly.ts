import { formatDuration, plural } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

const DAY_MS = 86_400_000;

export function isoWeekLabel(iso: string): string {
  const d = new Date(iso);
  const day = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  // the week belongs to the year of its Thursday
  const thursday = day + (3 - ((d.getUTCDay() + 6) % 7)) * DAY_MS;
  const year = new Date(thursday).getUTCFullYear();
  const week = Math.floor((thursday - Date.UTC(year, 0, 1)) / DAY_MS / 7) + 1;
  return `${year}-W${String(week).padStart(2, "0")}`;
}

export function runWeekly(_args: string[] = []): number {
  const shifts = listShifts();
  if (shifts.length === 0) {
    process.stdout.write("no shifts yet\n");
    return 0;
  }
  const now = new Date(nowIso()).getTime();
  const weeks = new Map<string, { shifts: number; notes: number; ms: number }>();
  for (const shift of shifts) {
    const label = isoWeekLabel(shift.startedAt);
    const week = weeks.get(label) ?? { shifts: 0, notes: 0, ms: 0 };
    const start = new Date(shift.startedAt).getTime();
    const end = shift.endedAt === null ? now : new Date(shift.endedAt).getTime();
    week.shifts += 1;
    week.notes += shift.notes.length;
    week.ms += end - start;
    weeks.set(label, week);
  }
  let out = "";
  for (const label of [...weeks.keys()].sort()) {
    const w = weeks.get(label)!;
    out += `${label}  ${plural(w.shifts, "shift")}  ${plural(w.notes, "note")}  ${formatDuration(w.ms)}\n`;
  }
  process.stdout.write(out);
  return 0;
}
