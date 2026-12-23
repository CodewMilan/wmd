import { resolveNote } from "./note-number.ts";
import { openShift, saveShift } from "./store.ts";
import type { NoteTarget } from "./note-number.ts";

function resolveLast(): NoteTarget {
  const shift = openShift();
  const n = shift?.notes.length ?? 0;
  if (!shift || n === 0) {
    process.stderr.write(shift ? "no notes to pin\n" : "no open shift\n");
    return { code: 1 };
  }
  return { shift, n };
}

export function runPin(args: string[]): number {
  const target = args[0] === "--last" ? resolveLast() : resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  shift.notes[n - 1].pinned = true;
  saveShift(shift);
  process.stdout.write(`pinned (${n})\n`);
  return 0;
}
