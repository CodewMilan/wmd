import { atTimeToday, noteTimeError, parseAtTime } from "./at-time.ts";
import { resolveNote } from "./note-number.ts";
import { nowIso, saveShift } from "./store.ts";

export function runMove(args: string[]): number {
  const target = resolveNote(args[0]);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const time = parseAtTime(args[1]);
  if (time === null) {
    process.stderr.write("invalid time\n");
    return 2;
  }
  const now = nowIso();
  const noteAt = atTimeToday(now, time);
  const timeError = noteTimeError(noteAt, shift.startedAt, now);
  if (timeError !== null) {
    process.stderr.write(`${timeError}\n`);
    return 2;
  }
  shift.notes[n - 1].at = noteAt;
  shift.notes.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  saveShift(shift);
  process.stdout.write(`moved (${n}) to ${time}\n`);
  return 0;
}
