import { plural } from "./format.ts";
import { listShifts, openShift } from "./store.ts";

export function runCount(args: string[] = []): number {
  if (args.includes("--all")) {
    const total = listShifts().reduce((sum, s) => sum + s.notes.length, 0);
    process.stdout.write(`${plural(total, "note")}\n`);
    return 0;
  }
  const shift = openShift();
  if (shift === null) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  process.stdout.write(`${plural(shift.notes.length, "note")}\n`);
  return 0;
}
