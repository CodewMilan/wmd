import { clock } from "./format.ts";
import { listShifts } from "./store.ts";
import type { Note } from "./store.ts";

export function printMatchingNotes(match: (note: Note) => boolean, none: string): number {
  const lines = listShifts().flatMap((shift) =>
    shift.notes.filter(match).map((n) => `${shift.id}  ${clock(n.at)}  ${n.text}\n`),
  );
  process.stdout.write(lines.length === 0 ? none : lines.join(""));
  return 0;
}
