import { openShift, saveShift } from "./store.ts";

export function runUndo(): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const note = shift.notes.pop();
  if (!note) {
    process.stderr.write("nothing to undo\n");
    return 1;
  }
  saveShift(shift);
  process.stdout.write(`removed: ${note.text}\n`);
  return 0;
}
