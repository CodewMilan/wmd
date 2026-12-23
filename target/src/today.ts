import { clock, plural } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

export function runToday(args: string[] = []): number {
  const day = new Date(nowIso()).toISOString().slice(0, 10);
  const notes = listShifts()
    .flatMap((shift) => shift.notes.map((note) => ({ shift: shift.id, at: note.at, text: note.text })))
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
  process.stdout.write(notes.length === 0 ? "no notes today\n" : notes.map((n) => `${clock(n.at)}  ${n.text}\n`).join(""));
  return 0;
}
