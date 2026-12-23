import { plural } from "./format.ts";
import { readIdFlag } from "./id-flag.ts";
import { readLimitFlag } from "./limit-flag.ts";
import { readPositiveIntFlag } from "./positive-int.ts";
import { listShifts } from "./store.ts";

export function runTags(args: string[] = []): number {
  const limit = readLimitFlag(args);
  if (limit === null) return 2;
  const min = readPositiveIntFlag(args, "--min", "min");
  if (min === null) return 2;
  const parsedShift = readIdFlag(args, "--shift");
  if (parsedShift === null) return 2;
  let shifts = listShifts();
  if (parsedShift.id !== undefined) {
    shifts = shifts.filter((s) => s.id === parsedShift.id);
    if (shifts.length === 0) {
      process.stderr.write(`unknown shift: ${parsedShift.id}\n`);
      return 1;
    }
  }
  const counts = new Map<string, number>();
  for (const shift of shifts) {
    for (const note of shift.notes) {
      for (const tag of note.tags ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  if (args.includes("--count")) {
    process.stdout.write(`${plural(counts.size, "tag")}\n`);
    return 0;
  }
  const rows = [...counts.entries()]
    .filter(([, count]) => count >= (min ?? 1))
    .sort((a, b) => (b[1] !== a[1] ? b[1] - a[1] : a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .slice(0, limit);
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify(rows.map(([tag, count]) => ({ tag, count })))}\n`);
    return 0;
  }
  if (rows.length === 0) {
    process.stdout.write("no tags yet\n");
    return 0;
  }
  process.stdout.write(rows.map(([tag, count]) => `${tag}  ${count}\n`).join(""));
  return 0;
}
