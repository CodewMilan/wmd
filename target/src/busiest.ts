import { plural } from "./format.ts";
import { readPositiveIntFlag } from "./positive-int.ts";
import { listShifts } from "./store.ts";

const hh = (hour: number): string => String(hour).padStart(2, "0");

export function runBusiest(args: string[] = []): number {
  const counts = new Array<number>(24).fill(0);
  for (const shift of listShifts()) {
    for (const note of shift.notes) counts[new Date(note.at).getUTCHours()] += 1;
  }
  const top = readPositiveIntFlag(args, "--top", "top");
  if (top === null) return 2;
  if (top !== undefined) {
    const ranked = counts.flatMap((n, hour) => (n > 0 ? [{ n, hour }] : [])).sort((a, b) => b.n - a.n || a.hour - b.hour);
    const lines = ranked.slice(0, top).map(({ n, hour }) => `${hh(hour)}:00  ${n}\n`);
    process.stdout.write(lines.length > 0 ? lines.join("") : "no notes yet\n");
    return 0;
  }
  const max = Math.max(...counts);
  const json = args.includes("--json");
  if (max === 0) {
    if (json) {
      process.stdout.write(`${JSON.stringify({ hour: null, notes: 0 })}\n`);
      return 0;
    }
    process.stdout.write("no notes yet\n");
    return 0;
  }
  const hour = counts.indexOf(max);
  if (json) {
    process.stdout.write(`${JSON.stringify({ hour, notes: max })}\n`);
    return 0;
  }
  process.stdout.write(`busiest hour: ${hh(hour)}:00-${hh((hour + 1) % 24)}:00 (${plural(max, "note")})\n`);
  return 0;
}
