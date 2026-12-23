import { formatDuration } from "./format.ts";
import { runStatsByOwner } from "./stats-by-owner.ts";
import { readSinceFlag } from "./since-flag.ts";
import { listShifts, nowIso } from "./store.ts";

export function runStats(args: string[] = []): number {
  if (args.includes("--by-owner")) return runStatsByOwner();
  const parsedSince = readSinceFlag(args);
  if (parsedSince === null) return 2;
  const since = parsedSince.since;
  const shifts = listShifts().filter((s) => since === undefined || Date.parse(s.startedAt) >= since);
  const now = new Date(nowIso()).getTime();
  let notes = 0;
  let open = 0;
  let longest: { id: string; ms: number } | null = null;
  for (const shift of shifts) {
    notes += shift.notes.length;
    if (shift.endedAt === null) open += 1;
    const end = shift.endedAt === null ? now : new Date(shift.endedAt).getTime();
    const ms = end - new Date(shift.startedAt).getTime();
    // shifts are ordered oldest first, so a strict comparison keeps the older one on a tie
    if (longest === null || ms > longest.ms) longest = { id: shift.id, ms };
  }
  if (args.includes("--open")) {
    process.stdout.write(`open: ${open}\n`);
    return 0;
  }
  if (args.includes("--json")) {
    const json = {
      shifts: shifts.length,
      notes,
      open,
      longest: longest && { id: longest.id, minutes: Math.floor(longest.ms / 60000) },
    };
    process.stdout.write(`${JSON.stringify(json)}\n`);
    return 0;
  }
  let out = `shifts: ${shifts.length}\nnotes: ${notes}\nopen: ${open}\n`;
  if (longest) out += `longest: ${longest.id} (${formatDuration(longest.ms)})\n`;
  process.stdout.write(out);
  return 0;
}
