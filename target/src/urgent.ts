import { printMatchingNotes } from "./note-list.ts";

export function runUrgent(_args: string[] = []): number {
  return printMatchingNotes((n) => n.sev === 1, "no urgent notes\n");
}
