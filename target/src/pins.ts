import { plural } from "./format.ts";
import { printMatchingNotes } from "./note-list.ts";
import { listShifts } from "./store.ts";

export const isPinned = (n: { pinned?: boolean }): boolean => n.pinned === true;

export function runPins(args: string[] = []): number {
  if (args.includes("--count")) {
    const total = listShifts().reduce((sum, s) => sum + s.notes.filter(isPinned).length, 0);
    process.stdout.write(`${plural(total, "pinned note")}\n`);
    return 0;
  }
  return printMatchingNotes(isPinned, "no pinned notes\n", args.includes("--json"));
}
