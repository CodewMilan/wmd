import { clock, plural } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";
import { readTagFlag } from "./tag-flag.ts";

export function runToday(args: string[] = []): number {
  const parsedTag = readTagFlag(args);
  if (parsedTag === null) return 2;
  const tagFilter = parsedTag.tag;
  const day = new Date(nowIso()).toISOString().slice(0, 10);
  const notes = listShifts()
    .flatMap((shift) => shift.notes
        .filter((note) => tagFilter === undefined || (note.tags ?? []).some((tag) => tag.toLowerCase() === tagFilter))
        .map((note) => ({ shift: shift.id, at: note.at, text: note.text })))
    .filter((note) => new Date(note.at).toISOString().slice(0, 10) === day)
    .sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
  if (args.includes("--count")) {
    process.stdout.write(`${plural(notes.length, "note")} today\n`);
    return 0;
  }
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify(notes)}\n`);
    return 0;
  }
  const shown = args.includes("--last") ? notes.slice(-1) : notes;
  process.stdout.write(shown.length === 0 ? "no notes today\n" : shown.map((n) => `${clock(n.at)}  ${n.text}\n`).join(""));
  return 0;
}
