import { clock, plural } from "./format.ts";
import { listShifts } from "./store.ts";
import type { Note } from "./store.ts";

export function printMatchingCount(match: (note: Note) => boolean, word: string): number {
  const total = listShifts().reduce((sum, shift) => sum + shift.notes.filter(match).length, 0);
  process.stdout.write(`${plural(total, word)}\n`);
  return 0;
}

export function printMatchingNotes(match: (note: Note) => boolean, none: string, json = false): number {
  if (json) {
    const rows = listShifts().flatMap((shift) =>
      shift.notes.filter(match).map((n) => ({ shift: shift.id, at: n.at, text: n.text })),
    );
    process.stdout.write(`${JSON.stringify(rows)}\n`);
    return 0;
  }
  const lines = listShifts().flatMap((shift) =>
    shift.notes.filter(match).map((n) => `${shift.id}  ${clock(n.at)}  ${n.text}\n`),
  );
  process.stdout.write(lines.length === 0 ? none : lines.join(""));
  return 0;
}
