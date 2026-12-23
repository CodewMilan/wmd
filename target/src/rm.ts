import { plural } from "./format.ts";
import { resolveNote } from "./note-number.ts";
import { openShift, saveShift } from "./store.ts";
import { readTagFlag } from "./tag-flag.ts";

function removeByTag(args: string[]): number | undefined {
  const flag = readTagFlag(args);
  if (flag === null) return 2;
  if (flag.tag === undefined) return undefined;
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const kept = shift.notes.filter((note) => !(note.tags ?? []).includes(flag.tag as string));
  const removed = shift.notes.length - kept.length;
  if (removed > 0) {
    shift.notes = kept;
    saveShift(shift);
  }
  process.stdout.write(`removed ${plural(removed, "note")}\n`);
  return 0;
}

export function runRm(args: string[]): number {
  const byTag = removeByTag(args);
  if (byTag !== undefined) return byTag;
  const target = resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const [note] = shift.notes.splice(n - 1, 1);
  saveShift(shift);
  process.stdout.write(`removed: ${note.text}\n`);
  return 0;
}
