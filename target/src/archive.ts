import { archiveShift, loadShift } from "./store.ts";

export function runArchive(args: string[]): number {
  const id = args[0];
  if (id === undefined || id === "") {
    process.stderr.write("id required\n");
    return 2;
  }
  const shift = loadShift(id);
  if (!shift) {
    process.stderr.write(`unknown shift: ${id}\n`);
    return 1;
  }
  if (shift.endedAt === null) {
    process.stderr.write("cannot archive an open shift\n");
    return 1;
  }
  archiveShift(id);
  process.stdout.write(`archived ${id}\n`);
  return 0;
}
