import { resolveNote } from "./note-number.ts";
import { saveShift } from "./store.ts";

export function runUnpin(args: string[]): number {
  const target = resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  delete shift.notes[n - 1].pinned;
  saveShift(shift);
  process.stdout.write(`unpinned (${n})\n`);
  return 0;
}
