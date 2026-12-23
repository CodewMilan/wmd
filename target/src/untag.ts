import { resolveNote } from "./note-number.ts";
import { saveShift } from "./store.ts";

export function runUntag(args: string[]): number {
  const target = resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const tag = (args[1] ?? "").trim().toLowerCase();
  if (tag === "") {
    process.stderr.write("tag value required\n");
    return 2;
  }
  const note = shift.notes[n - 1];
  if (!note.tags.includes(tag)) {
    process.stderr.write(`note ${n} has no tag ${tag}\n`);
    return 1;
  }
  note.tags = note.tags.filter((t) => t !== tag);
  saveShift(shift);
  process.stdout.write(`untagged (${n}): ${tag}\n`);
  return 0;
}
