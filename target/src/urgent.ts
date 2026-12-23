import { printMatchingCount, printMatchingNotes } from "./note-list.ts";

const isUrgent = (n: { sev?: number }): boolean => n.sev === 1;

export function runUrgent(args: string[] = []): number {
  if (args.includes("--count")) return printMatchingCount(isUrgent, "urgent note");
  return printMatchingNotes(isUrgent, "no urgent notes\n", args.includes("--json"));
}
