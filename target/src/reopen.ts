import { listShifts, openShift, saveShift } from "./store.ts";

export function runReopen(): number {
  const open = openShift();
  if (open) {
    process.stderr.write(`shift already open: ${open.id}\n`);
    return 1;
  }
  const shift = listShifts().at(-1);
  if (!shift) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  shift.endedAt = null;
  saveShift(shift);
  process.stdout.write(`reopened ${shift.id}\n`);
  return 0;
}
