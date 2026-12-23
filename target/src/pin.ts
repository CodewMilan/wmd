import { resolveNote } from "./note-number.ts";
import { saveShift } from "./store.ts";

export function runPin(args: string[]): number {
  const target = resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  shift.notes[n - 1].pinned = true;
  saveShift(shift);
  process.stdout.write(`pinned (${n})\n`);
  return 0;
}
