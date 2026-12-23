import { printMatchingNotes } from "./note-list.ts";

export function runPins(args: string[] = []): number {
  return printMatchingNotes((n) => n.pinned === true, "no pinned notes\n", args.includes("--json"));
}
