import { runRollup } from "./rollup.ts";

const DAY_MS = 86_400_000;

// ISO 8601 week label of the UTC date: the week belongs to the year of its Thursday.
export function isoWeekLabel(iso: string): string {
  const d = new Date(iso);
  const day = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const thursday = day + (4 - (new Date(day).getUTCDay() || 7)) * DAY_MS;
  const year = new Date(thursday).getUTCFullYear();
  const week = Math.floor((thursday - Date.UTC(year, 0, 1)) / DAY_MS / 7) + 1;
  return `${year}-W${String(week).padStart(2, "0")}`;
}

export function runWeekly(args: string[] = []): number {
  return runRollup(isoWeekLabel, args.includes("--json"), "week");
}
