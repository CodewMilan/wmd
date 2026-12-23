import { resolveNote } from "./note-number.ts";
import { saveShift } from "./store.ts";

export function runRm(args: string[]): number {
  const target = resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const [note] = shift.notes.splice(n - 1, 1);
  saveShift(shift);
  process.stdout.write(`removed: ${note.text}\n`);
  return 0;
}
