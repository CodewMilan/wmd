import { atTimeToday, parseAtTime } from "./at-time.ts";
import { formatDuration, plural } from "./format.ts";
import { nowIso, openShift, saveShift } from "./store.ts";

export function runEnd(args: string[] = [], handoffTo?: string): number {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const noteIndex = args.indexOf("--note");
  const noteText = noteIndex === -1 ? null : args.slice(noteIndex + 1).join(" ");
  if (noteText !== null && noteText.trim() === "") {
    process.stderr.write("note text required\n");
    return 2;
  }
  if (noteIndex !== -1) args = args.slice(0, noteIndex);
  const open = (shift.checklist ?? []).filter((item) => !item.done).length;
  if (open > 0 && !args.includes("--force")) {
    process.stderr.write(`${plural(open, "checklist item")} open (use --force)\n`);
    return 1;
  }
  const now = nowIso();
  let endedAt = now;
  const atIndex = args.indexOf("--at");
  if (atIndex !== -1) {
    const atTime = parseAtTime(args[atIndex + 1]);
    if (atTime === null) {
      process.stderr.write("invalid --at value\n");
      return 2;
    }
    endedAt = atTimeToday(now, atTime);
    const lastEntry = Math.max(
      Date.parse(shift.startedAt),
      ...shift.notes.map((note) => Date.parse(note.at)),
    );
    if (Date.parse(endedAt) < lastEntry) {
      process.stderr.write("end time before last entry\n");
      return 2;
    }
    if (Date.parse(endedAt) > Date.parse(now)) {
      process.stderr.write("end time in the future\n");
      return 2;
    }
  }
  if (noteText !== null) shift.notes.push({ at: endedAt, text: noteText, tags: [] });
  shift.endedAt = endedAt;
  if (handoffTo !== undefined) shift.handoffTo = handoffTo;
  const dryRun = args.includes("--dry-run");
  if (!dryRun) saveShift(shift);
  const elapsed = Date.parse(endedAt) - Date.parse(shift.startedAt);
  const handoff = handoffTo === undefined ? "" : ` · handed to ${handoffTo}`;
  process.stdout.write(
    `${dryRun ? "would end" : "ended"} ${shift.id} · ${plural(shift.notes.length, "note")} · ${formatDuration(elapsed)}${handoff}\n`,
  );
  return 0;
}
