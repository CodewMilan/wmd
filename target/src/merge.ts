import { plural } from "./format.ts";
import { deleteShift, loadShift, saveShift, type Shift } from "./store.ts";

export function runMerge(args: string[] = []): number {
  if (args.length < 2) {
    process.stderr.write("usage: nightkit merge <target> <source>\n");
    return 2;
  }
  const [targetId, sourceId] = args;
  if (targetId === sourceId) {
    process.stderr.write("cannot merge a shift into itself\n");
    return 2;
  }
  const shifts: Shift[] = [];
  for (const id of [targetId, sourceId]) {
    const shift = loadShift(id);
    if (!shift) {
      process.stderr.write(`unknown shift: ${id}\n`);
      return 1;
    }
    shifts.push(shift);
  }
  const [target, source] = shifts;
  if (target.endedAt === null || source.endedAt === null) {
    process.stderr.write("cannot merge an open shift\n");
    return 1;
  }
  target.startedAt = source.startedAt < target.startedAt ? source.startedAt : target.startedAt;
  target.endedAt = source.endedAt > target.endedAt ? source.endedAt : target.endedAt;
  target.notes = [...target.notes, ...source.notes].sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
  saveShift(target);
  deleteShift(source.id);
  process.stdout.write(`merged ${source.id} into ${target.id} (${plural(target.notes.length, "note")})\n`);
  return 0;
}
