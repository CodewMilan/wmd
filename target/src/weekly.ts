import { formatDuration, plural } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

const DAY_MS = 86_400_000;

// ISO 8601 week label of the UTC date: the week belongs to the year of its Thursday.
export function isoWeekLabel(iso: string): string {
  const d = new Date(iso);
  const day = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const thursday = day + (4 - (new Date(day).getUTCDay() || 7)) * DAY_MS;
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
    const end = shift.endedAt === null ? now : new Date(shift.endedAt).getTime();
    week.shifts += 1;
    week.notes += shift.notes.length;
    week.ms += end - new Date(shift.startedAt).getTime();
    weeks.set(label, week);
  }
  // shifts are ordered oldest first and labels sort chronologically, so insertion order is oldest first
  let out = "";
  for (const [label, w] of weeks) {
    out += `${label}  ${plural(w.shifts, "shift")}  ${plural(w.notes, "note")}  ${formatDuration(w.ms)}\n`;
  }
  process.stdout.write(out);
  return 0;
}
