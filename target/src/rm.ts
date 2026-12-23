import { openShift, saveShift } from "./store.ts";

export function runRm(args: string[]): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const arg = args[0];
  if (arg === undefined) {
    process.stderr.write("note number required\n");
    return 2;
  }
  const n = /^\d+$/.test(arg) ? Number(arg) : NaN;
  if (!Number.isSafeInteger(n) || n < 1 || n > shift.notes.length) {
    process.stderr.write(`no note ${arg}\n`);
    return 2;
  }
  const [removed] = shift.notes.splice(n - 1, 1);
  saveShift(shift);
  process.stdout.write(`removed: ${removed.text}\n`);
  return 0;
}
