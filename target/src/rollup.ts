import { formatDuration, plural } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

// Rolls shifts up by the label of their start time and prints one line per label, oldest first.
export function runRollup(labelFor: (startedAt: string) => string, json = false, key = "day", last?: number): number {
  const shifts = listShifts();
  if (shifts.length === 0) {
    process.stdout.write(json ? "[]\n" : "no shifts yet\n");
    return 0;
  }
  const now = new Date(nowIso()).getTime();
  const groups = new Map<string, { shifts: number; notes: number; ms: number }>();
  for (const shift of shifts) {
    const label = labelFor(shift.startedAt);
    const group = groups.get(label) ?? { shifts: 0, notes: 0, ms: 0 };
    const end = shift.endedAt === null ? now : new Date(shift.endedAt).getTime();
    group.shifts += 1;
    group.notes += shift.notes.length;
    group.ms += end - new Date(shift.startedAt).getTime();
    groups.set(label, group);
  }
  // shifts are ordered oldest first and labels sort chronologically, so insertion order is oldest first
  const entries = last === undefined ? [...groups] : [...groups].slice(-last);
  if (json) {
    const rows = entries.map(([label, g]) => ({
      [key]: label,
      shifts: g.shifts,
      notes: g.notes,
      minutes: Math.floor(g.ms / 60_000),
    }));
    process.stdout.write(`${JSON.stringify(rows)}\n`);
    return 0;
  }
  let out = "";
  for (const [label, g] of entries) {
    out += `${label}  ${plural(g.shifts, "shift")}  ${plural(g.notes, "note")}  ${formatDuration(g.ms)}\n`;
  }
  process.stdout.write(out);
  return 0;
}
