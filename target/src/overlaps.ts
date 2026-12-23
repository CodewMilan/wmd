import { listShifts, nowIso } from "./store.ts";

export function runOverlaps(_args: string[] = []): number {
  const now = new Date(nowIso()).getTime();
  const ranges = listShifts().map((s) => ({
    id: s.id,
    start: new Date(s.startedAt).getTime(),
    end: s.endedAt === null ? now : new Date(s.endedAt).getTime(),
  }));
  const pairs: [string, string][] = [];
  for (let i = 0; i < ranges.length; i++) {
    for (let j = i + 1; j < ranges.length; j++) {
      const [older, newer] = ranges[i].start <= ranges[j].start ? [ranges[i], ranges[j]] : [ranges[j], ranges[i]];
      if (newer.start < older.end) pairs.push([older.id, newer.id]);
    }
  }
  if (pairs.length === 0) {
    process.stdout.write("no overlaps\n");
    return 0;
  }
  pairs.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0));
  process.stdout.write(`${pairs.map(([a, b]) => `${a} overlaps ${b}`).join("\n")}\n`);
  return 0;
}
