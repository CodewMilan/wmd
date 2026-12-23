import { plural } from "./format.ts";
import { parsePositiveInt } from "./positive-int.ts";
import { openShift, saveShift } from "./store.ts";

export function runUndo(args: string[] = []): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const dryRun = args.includes("--dry-run");
  const rawCount = args.find((a) => !a.startsWith("--"));
  if (rawCount !== undefined) {
    const count = parsePositiveInt(rawCount);
    if (count === null) {
      process.stderr.write("n must be a positive integer\n");
      return 2;
    }
    if (count > shift.notes.length) {
      process.stderr.write(`only ${plural(shift.notes.length, "note")} to undo\n`);
      return 1;
    }
    if (dryRun) {
      process.stdout.write(`would remove ${plural(count, "note")}\n`);
      return 0;
    }
    shift.notes.splice(-count);
    saveShift(shift);
    process.stdout.write(`removed ${plural(count, "note")}\n`);
    return 0;
  }
  const note = dryRun ? shift.notes[shift.notes.length - 1] : shift.notes.pop();
  if (!note) {
    process.stderr.write("nothing to undo\n");
    return 1;
  }
  if (dryRun) {
    process.stdout.write(`would remove: ${note.text}\n`);
    return 0;
  }
  saveShift(shift);
  process.stdout.write(`removed: ${note.text}\n`);
  return 0;
}
