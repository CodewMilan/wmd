import { resolveNote } from "./note-number.ts";
import type { NoteTarget } from "./note-number.ts";
import { openShift, saveShift } from "./store.ts";

function resolveLastNote(): NoteTarget {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return { code: 1 };
  }
  if (shift.notes.length === 0) {
    process.stderr.write("no notes to edit\n");
    return { code: 1 };
  }
  return { shift, n: shift.notes.length };
}

export function runEdit(args: string[]): number {
  const last = args[0] === "--last";
  const append = args[0] === "--append";
  const rest = last || append ? args.slice(1) : args;
  const target = last ? resolveLastNote() : resolveNote(rest[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const given = (last ? rest : rest.slice(1)).join(" ");
  if (given.trim() === "") {
    process.stderr.write("note text required\n");
    return 2;
  }
  const text = append ? `${shift.notes[n - 1].text} ${given}` : given;
  shift.notes[n - 1].text = text;
  saveShift(shift);
  process.stdout.write(`edited (${n}): ${text}\n`);
  return 0;
}
