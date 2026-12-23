import { formatDuration, plural } from "./format.ts";
import { loadShift, nowIso, type Shift } from "./store.ts";

function elapsedMs(shift: Shift): number {
  return Date.parse(shift.endedAt ?? nowIso()) - Date.parse(shift.startedAt);
}

function signed(n: number): string {
  return n < 0 ? "-" : "+";
}

export function runCompare(args: string[] = []): number {
  if (args.length < 2) {
    process.stderr.write("usage: nightkit compare <id> <id>\n");
    return 2;
  }
  const shifts: Shift[] = [];
  for (const id of args.slice(0, 2)) {
    const shift = loadShift(id);
    if (!shift) {
      process.stderr.write(`unknown shift: ${id}\n`);
      return 1;
    }
    shifts.push(shift);
  }
  const [a, b] = shifts;
  const lines = shifts.map(
    (s) => `${s.id}: ${formatDuration(elapsedMs(s))}, ${plural(s.notes.length, "note")}`,
  );
  const minutes = (s: Shift): number => Math.floor(Math.max(0, elapsedMs(s)) / 60_000);
  const ms = (minutes(b) - minutes(a)) * 60_000;
  const notes = b.notes.length - a.notes.length;
  lines.push(
    `difference: ${signed(ms)}${formatDuration(Math.abs(ms))}, ${signed(notes)}${plural(Math.abs(notes), "note")}`,
  );
  process.stdout.write(`${lines.join("\n")}\n`);
  return 0;
}
