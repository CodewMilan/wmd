import { plural } from "./format.ts";
import { listShifts, openShift } from "./store.ts";

export function runCount(args: string[] = []): number {
  let total: number;
  if (args.includes("--all")) {
    total = listShifts().reduce((sum, s) => sum + s.notes.length, 0);
  } else {
    const shift = openShift();
    if (shift === null) {
      process.stderr.write("no open shift\n");
      return 1;
    }
    total = shift.notes.length;
  }
  const out = args.includes("--json") ? JSON.stringify({ notes: total }) : plural(total, "note");
  process.stdout.write(`${out}\n`);
  return 0;
}
