import { openShift, saveShift } from "./store.ts";

export function runEdit(args: string[]): number {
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
  const text = args.slice(1).join(" ");
  if (text.trim() === "") {
    process.stderr.write("note text required\n");
    return 2;
  }
  shift.notes[n - 1].text = text;
  saveShift(shift);
  process.stdout.write(`edited (${n}): ${text}\n`);
  return 0;
}
