import { plural } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

const DAY_MS = 86_400_000;

export function runStreak(_args: string[] = []): number {
  const days = new Set(listShifts().map((s) => s.startedAt.slice(0, 10)));
  let day = new Date(nowIso()).getTime();
  let streak = 0;
  while (days.has(new Date(day).toISOString().slice(0, 10))) {
    streak += 1;
    day -= DAY_MS;
  }
  process.stdout.write(`streak: ${plural(streak, "day")}\n`);
  return 0;
}
