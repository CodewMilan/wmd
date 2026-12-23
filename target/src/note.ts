import { nowIso, openShift, saveShift } from "./store.ts";

export function runNote(args: string[]): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const text = args.join(" ");
  if (text.trim() === "") {
    process.stderr.write("note text required\n");
    return 2;
  }
  shift.notes.push({ at: nowIso(), text, tags: [] });
  saveShift(shift);
  process.stdout.write(`noted (${shift.notes.length})\n`);
  return 0;
}
