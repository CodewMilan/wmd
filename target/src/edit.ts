import { resolveNote } from "./note-number.ts";
import { saveShift } from "./store.ts";

export function runEdit(args: string[]): number {
  const target = resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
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
