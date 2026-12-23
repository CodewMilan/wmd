import { atTimeToday, parseAtTime } from "./at-time.ts";
import { loadConfig } from "./config.ts";
import { shiftIdFor } from "./format.ts";
import { nowIso, openShift, saveShift } from "./store.ts";
import type { Shift } from "./store.ts";

export function runStart(args: string[] = []): number {
  const open = openShift();
  if (open) {
    process.stderr.write(`shift already open: ${open.id}\n`);
    return 1;
  }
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
  const shift: Shift = { id: shiftIdFor(startedAt), startedAt, endedAt: null, notes: [] };
  const owner = loadConfig().name?.trim() ?? "";
  if (owner !== "") shift.owner = owner;
  saveShift(shift);
  process.stdout.write(`started ${shift.id}\n`);
  return 0;
}
