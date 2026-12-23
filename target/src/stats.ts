import { formatDuration } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

export function runStats(_args: string[] = []): number {
  const shifts = listShifts();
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
  let out = `shifts: ${shifts.length}\nnotes: ${notes}\nopen: ${open}\n`;
  if (longest) out += `longest: ${longest.id} (${formatDuration(longest.ms)})\n`;
  process.stdout.write(out);
  return 0;
}
