import { atTimeToday, noteTimeError, parseAtTime } from "./at-time.ts";
import { parsePositiveInt } from "./positive-int.ts";
import { isValidTag } from "./tag-flag.ts";
import { nowIso, openShift, saveShift } from "./store.ts";

const MAX_NOTE_LENGTH = 280;
export const MAX_TAGS = 5;

export function runNote(args: string[]): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const words: string[] = [];
  const tags: string[] = [];
  let atTime: string | null = null;
  let link: string | undefined;
  let sev: number | undefined;
  let pinned = false;
  let quiet = false;
  let ago: number | null = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--tag") {
      const value = args[++i];
      if (value === undefined || value.trim() === "") {
        process.stderr.write("tag value required\n");
        return 2;
      }
      const tag = value.trim().toLowerCase();
      if (!isValidTag(tag)) {
        process.stderr.write(`invalid tag: ${tag}\n`);
        return 2;
      }
      if (!tags.includes(tag)) tags.push(tag);
    } else if (args[i] === "--link") {
      const value = args[++i]?.trim();
      if (!value || value.startsWith("--")) {
        process.stderr.write("link value required\n");
        return 2;
      }
      if (!/^https?:\/\//.test(value)) {
        process.stderr.write("invalid link\n");
        return 2;
      }
      link = value;
    } else if (args[i] === "--sev") {
      const value = args[++i];
      if (value !== "1" && value !== "2" && value !== "3") {
        process.stderr.write("sev must be 1, 2 or 3\n");
        return 2;
      }
      sev = Number(value);
    } else if (args[i] === "--pin") {
      pinned = true;
    } else if (args[i] === "--quiet") {
      quiet = true;
    } else if (args[i] === "--at") {
      atTime = parseAtTime(args[++i]);
      if (atTime === null) {
        process.stderr.write("invalid --at value\n");
        return 2;
      }
    } else if (args[i] === "--ago") {
      ago = parsePositiveInt(args[++i]);
      if (ago === null) {
        process.stderr.write("ago must be a positive integer\n");
        return 2;
      }
    } else {
      words.push(args[i]);
    }
  }
  if (tags.length > MAX_TAGS) {
    process.stderr.write(`at most ${MAX_TAGS} tags per note\n`);
    return 2;
  }
  const text = words.join(" ");
  if (text.trim() === "") {
    process.stderr.write("note text required\n");
    return 2;
  }
  if (text.length > MAX_NOTE_LENGTH) {
    process.stderr.write(`note too long (max ${MAX_NOTE_LENGTH} characters)\n`);
    return 2;
  }
  const now = nowIso();
  let noteAt = now;
  if (atTime !== null || ago !== null) {
    noteAt = ago !== null ? new Date(Date.parse(now) - ago * 60_000).toISOString() : atTimeToday(now, atTime as string);
    const timeError = noteTimeError(noteAt, shift.startedAt, now);
    if (timeError !== null) {
      process.stderr.write(`${timeError}\n`);
      return 2;
    }
  }
  let index = shift.notes.length;
  while (index > 0 && Date.parse(shift.notes[index - 1].at) > Date.parse(noteAt)) index--;
  shift.notes.splice(index, 0, { at: noteAt, text, tags, ...(link !== undefined && { link }), ...(sev !== undefined && { sev }), ...(pinned && { pinned }) });
  saveShift(shift);
  if (!quiet) process.stdout.write(`noted (${shift.notes.length})\n`);
  return 0;
}
