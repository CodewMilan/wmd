import { nowIso, openShift, saveShift } from "./store.ts";

const MAX_NOTE_LENGTH = 280;

export function runNote(args: string[]): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const words: string[] = [];
  const tags: string[] = [];
  let atTime: string | null = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--tag") {
      const value = args[++i];
      if (value === undefined || value.trim() === "") {
        process.stderr.write("tag value required\n");
        return 2;
      }
      const tag = value.trim().toLowerCase();
      if (!tags.includes(tag)) tags.push(tag);
    } else if (args[i] === "--at") {
      const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(args[++i] ?? "");
      if (!match) {
        process.stderr.write("invalid --at value\n");
        return 2;
      }
      atTime = match[0];
    } else {
      words.push(args[i]);
    }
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
  if (atTime !== null) {
    noteAt = `${now.slice(0, 10)}T${atTime}:00.000Z`;
    if (Date.parse(noteAt) < Date.parse(shift.startedAt)) {
      process.stderr.write("note time before shift start\n");
      return 2;
    }
    if (Date.parse(noteAt) > Date.parse(now)) {
      process.stderr.write("note time in the future\n");
      return 2;
    }
  }
  let index = shift.notes.length;
  while (index > 0 && Date.parse(shift.notes[index - 1].at) > Date.parse(noteAt)) index--;
  shift.notes.splice(index, 0, { at: noteAt, text, tags });
  saveShift(shift);
  process.stdout.write(`noted (${shift.notes.length})\n`);
  return 0;
}
