import { deleteShift, listShifts } from "./store.ts";

export function runPrune(args: string[]): number {
  const index = args.indexOf("--keep");
  const value = index === -1 ? undefined : args[index + 1];
  if (value === undefined || !/^\d+$/.test(value)) {
    process.stderr.write("keep must be a non-negative integer\n");
    return 2;
  }
  const keep = Number(value);
  if (!Number.isSafeInteger(keep)) {
    process.stderr.write("keep must be a non-negative integer\n");
    return 2;
  }
  // listShifts is sorted oldest first by startedAt.
  const ended = listShifts().filter((s) => s.endedAt !== null);
  const doomed = ended.slice(0, Math.max(0, ended.length - keep));
  for (const shift of doomed) deleteShift(shift.id);
  process.stdout.write(`pruned ${doomed.length}\n`);
  return 0;
}
