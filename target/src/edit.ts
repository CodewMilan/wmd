import { resolveNote } from "./note-number.ts";
import { saveShift } from "./store.ts";

export function runEdit(args: string[]): number {
  const append = args[0] === "--append";
  const rest = append ? args.slice(1) : args;
  const target = resolveNote(rest[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const given = rest.slice(1).join(" ");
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
