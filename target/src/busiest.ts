import { plural } from "./format.ts";
import { listShifts } from "./store.ts";

const hh = (hour: number): string => String(hour).padStart(2, "0");

export function runBusiest(_args: string[] = []): number {
  const counts = new Array<number>(24).fill(0);
  for (const shift of listShifts()) {
    for (const note of shift.notes) counts[new Date(note.at).getUTCHours()] += 1;
  }
  const max = Math.max(...counts);
  if (max === 0) {
    process.stdout.write("no notes yet\n");
    return 0;
  }
  const hour = counts.indexOf(max);
  process.stdout.write(`busiest hour: ${hh(hour)}:00-${hh((hour + 1) % 24)}:00 (${plural(max, "note")})\n`);
  return 0;
}
