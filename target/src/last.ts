import { printLatestShiftNote } from "./edge-note.ts";

export function runLast(_args: string[] = []): number {
  return printLatestShiftNote((notes) => notes.at(-1));
}
