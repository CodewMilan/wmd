import { openShift, saveShift } from "./store.ts";

export function runUndo(args: string[] = []): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const dryRun = args.includes("--dry-run");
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
