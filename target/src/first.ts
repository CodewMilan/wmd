import { printLatestShiftNote } from "./edge-note.ts";

export function runFirst(_args: string[] = []): number {
  return printLatestShiftNote((notes) => notes[0]);
}
