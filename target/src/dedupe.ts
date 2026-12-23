import { plural } from "./format.ts";
import { openShift, saveShift } from "./store.ts";
import type { Note } from "./store.ts";

export function dedupeNotes(notes: Note[]): Note[] {
  const kept: Note[] = [];
  for (const note of notes) {
    const previous = kept[kept.length - 1];
    if (previous === undefined || previous.text.trim() !== note.text.trim()) kept.push(note);
  }
  return kept;
}

export function runDedupe(): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const kept = dedupeNotes(shift.notes);
  const removed = shift.notes.length - kept.length;
  if (removed > 0) {
    shift.notes = kept;
    saveShift(shift);
  }
  process.stdout.write(`removed ${plural(removed, "duplicate note")}\n`);
  return 0;
}
