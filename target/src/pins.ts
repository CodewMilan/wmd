import { printMatchingCount, printMatchingNotes } from "./note-list.ts";

export const isPinned = (n: { pinned?: boolean }): boolean => n.pinned === true;

export function runPins(args: string[] = []): number {
  if (args.includes("--count")) return printMatchingCount(isPinned, "pinned note");
  return printMatchingNotes(isPinned, "no pinned notes\n", args.includes("--json"));
}
