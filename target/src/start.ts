import { loadConfig } from "./config.ts";
import { shiftIdFor } from "./format.ts";
import { nowIso, openShift, saveShift } from "./store.ts";
import type { Shift } from "./store.ts";

export function runStart(): number {
  const open = openShift();
  if (open) {
    process.stderr.write(`shift already open: ${open.id}\n`);
    return 1;
  }
  const now = nowIso();
  const shift: Shift = { id: shiftIdFor(now), startedAt: now, endedAt: null, notes: [] };
  const owner = loadConfig().name?.trim() ?? "";
  if (owner !== "") shift.owner = owner;
  saveShift(shift);
  process.stdout.write(`started ${shift.id}\n`);
  return 0;
}
