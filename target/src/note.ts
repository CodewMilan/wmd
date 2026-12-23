import { nowIso, openShift, saveShift } from "./store.ts";

export function runNote(args: string[]): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const words: string[] = [];
  const tags: string[] = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--tag") {
      const value = args[++i];
      if (value === undefined || value.trim() === "") {
        process.stderr.write("tag value required\n");
        return 2;
      }
      const tag = value.trim().toLowerCase();
      if (!tags.includes(tag)) tags.push(tag);
    } else {
      words.push(args[i]);
    }
  }
  const text = words.join(" ");
  if (text.trim() === "") {
    process.stderr.write("note text required\n");
    return 2;
  }
  shift.notes.push({ at: nowIso(), text, tags });
  saveShift(shift);
  process.stdout.write(`noted (${shift.notes.length})\n`);
  return 0;
}
