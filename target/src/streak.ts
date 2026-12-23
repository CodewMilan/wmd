import { plural } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

const DAY_MS = 86_400_000;

function bestStreak(days: Set<string>): number {
  let best = 0;
  for (const d of days) {
    if (days.has(new Date(Date.parse(d) - DAY_MS).toISOString().slice(0, 10))) continue;
    let len = 0;
    for (let t = Date.parse(d); days.has(new Date(t).toISOString().slice(0, 10)); t += DAY_MS) len += 1;
    best = Math.max(best, len);
  }
  return best;
}

function currentStreak(days: Set<string>): number {
  let day = new Date(nowIso()).getTime();
  let streak = 0;
  while (days.has(new Date(day).toISOString().slice(0, 10))) {
    streak += 1;
    day -= DAY_MS;
  }
  return streak;
}

export function runStreak(args: string[] = []): number {
  const days = new Set(listShifts().map((s) => s.startedAt.slice(0, 10)));
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify({ current: currentStreak(days), best: bestStreak(days) })}\n`);
    return 0;
  }
  if (args.includes("--best")) {
    process.stdout.write(`best streak: ${plural(bestStreak(days), "day")}\n`);
    return 0;
  }
  process.stdout.write(`streak: ${plural(currentStreak(days), "day")}\n`);
  return 0;
}
