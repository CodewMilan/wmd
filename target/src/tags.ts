import { readLimitFlag } from "./limit-flag.ts";
import { listShifts } from "./store.ts";

export function runTags(args: string[] = []): number {
  const limit = readLimitFlag(args);
  if (limit === null) return 2;
  const counts = new Map<string, number>();
  for (const shift of listShifts()) {
    for (const note of shift.notes) {
      for (const tag of note.tags ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  const rows = [...counts.entries()]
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
