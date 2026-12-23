import { isArchived, restoreShift, shiftExists } from "./store.ts";

export function runRestore(args: string[]): number {
  const id = args[0];
  if (id === undefined || id === "") {
    process.stderr.write("id required\n");
    return 2;
  }
  if (!isArchived(id)) {
    process.stderr.write(`not archived: ${id}\n`);
    return 1;
  }
  if (shiftExists(id)) {
    process.stderr.write(`shift already exists: ${id}\n`);
    return 1;
  }
  restoreShift(id);
  process.stdout.write(`restored ${id}\n`);
  return 0;
}
