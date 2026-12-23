import { MAX_TAGS } from "./note.ts";
import { resolveNote } from "./note-number.ts";
import { saveShift } from "./store.ts";
import { isValidTag } from "./tag-flag.ts";

export function runTag(args: string[]): number {
  const target = resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const given = args.slice(1).map((value) => value.trim().toLowerCase());
  if (given.length === 0 || given.some((tag) => tag === "")) {
    process.stderr.write("tag value required\n");
    return 2;
  }
  const invalid = given.find((tag) => !isValidTag(tag));
  if (invalid !== undefined) {
    process.stderr.write(`invalid tag: ${invalid}\n`);
    return 2;
  }
  const tags = [...new Set([...shift.notes[n - 1].tags, ...given])];
  if (tags.length > MAX_TAGS) {
    process.stderr.write(`at most ${MAX_TAGS} tags per note\n`);
    return 2;
  }
  shift.notes[n - 1].tags = tags;
  saveShift(shift);
  process.stdout.write(`tagged (${n}): ${tags.map((tag) => `#${tag}`).join(" ")}\n`);
  return 0;
}
