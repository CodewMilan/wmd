import { plural } from "./format.ts";
import { listShifts, saveShift } from "./store.ts";

export function runRenameTag(args: string[]): number {
  if (args.length < 2) {
    process.stderr.write("usage: nightkit rename-tag <old> <new>\n");
    return 2;
  }
  const from = args[0].toLowerCase();
  const to = args[1].toLowerCase();
  let renamed = 0;
  for (const shift of listShifts()) {
    let changed = false;
    for (const note of shift.notes) {
      const tags = note.tags ?? [];
      if (!tags.includes(from)) continue;
      note.tags = [...new Set(tags.map((tag) => (tag === from ? to : tag)))];
      renamed++;
      changed = true;
    }
    if (changed) saveShift(shift);
  }
  process.stdout.write(`renamed in ${plural(renamed, "note")}\n`);
  return 0;
}
