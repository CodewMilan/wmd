import { atTimeToday, parseAtTime } from "./at-time.ts";
import { loadConfig } from "./config.ts";
import { shiftIdFor } from "./format.ts";
import { readPositiveIntFlag } from "./positive-int.ts";
import { nowIso, openShift, saveShift } from "./store.ts";
import type { Shift } from "./store.ts";

export function runStart(args: string[] = []): number {
  const open = openShift();
  if (open) {
    process.stderr.write(`shift already open: ${open.id}\n`);
    return 1;
  }
  const noteIndex = args.indexOf("--note");
  const noteText = noteIndex === -1 ? null : args.slice(noteIndex + 1).join(" ");
  if (noteText !== null && noteText.trim() === "") {
    process.stderr.write("note text required\n");
    return 2;
  }
  if (noteIndex !== -1) args = args.slice(0, noteIndex);
  const now = nowIso();
  let startedAt = now;
  const atIndex = args.indexOf("--at");
  if (atIndex !== -1) {
    const atTime = parseAtTime(args[atIndex + 1]);
    if (atTime === null) {
      process.stderr.write("invalid --at value\n");
      return 2;
    }
    startedAt = atTimeToday(now, atTime);
    if (Date.parse(startedAt) > Date.parse(now)) {
      process.stderr.write("start time in the future\n");
      return 2;
    }
  }
  const ago = readPositiveIntFlag(args, "--ago", "ago");
  if (ago === null) return 2;
  if (ago !== undefined && atIndex === -1) startedAt = new Date(Date.parse(now) - ago * 60_000).toISOString();
  const shift: Shift = { id: shiftIdFor(startedAt), startedAt, endedAt: null, notes: [] };
  if (noteText !== null) shift.notes.push({ at: startedAt, text: noteText, tags: [] });
  const owner = loadConfig().name?.trim() ?? "";
  if (owner !== "") shift.owner = owner;
  saveShift(shift);
  process.stdout.write(`started ${shift.id}\n`);
  return 0;
}
