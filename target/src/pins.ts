import { printMatchingNotes } from "./note-list.ts";

export function runPins(_args: string[] = []): number {
  return printMatchingNotes((n) => n.pinned === true, "no pinned notes\n");
}
