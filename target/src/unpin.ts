import { resolveNote } from "./note-number.ts";
import { plural } from "./format.ts";
import { openShift, saveShift } from "./store.ts";

function unpinAll(): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const pinned = shift.notes.filter((note) => note.pinned);
  for (const note of pinned) delete note.pinned;
  if (pinned.length > 0) saveShift(shift);
  process.stdout.write(`unpinned ${plural(pinned.length, "note")}\n`);
  return 0;
}

export function runUnpin(args: string[]): number {
  if (args[0] === "--all") return unpinAll();
  const target = resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  delete shift.notes[n - 1].pinned;
  saveShift(shift);
  process.stdout.write(`unpinned (${n})\n`);
  return 0;
}
