import { formatDuration } from "./format.ts";
import { listShifts } from "./store.ts";

export function runAverage(_args: string[] = []): number {
  const ended = listShifts().filter((shift) => shift.endedAt !== null);
  if (ended.length === 0) {
    process.stdout.write("no ended shifts\n");
    return 0;
  }
  let ms = 0;
  let notes = 0;
  for (const shift of ended) {
    ms += new Date(shift.endedAt as string).getTime() - new Date(shift.startedAt).getTime();
    notes += shift.notes.length;
  }
  process.stdout.write(
    `ended shifts: ${ended.length}\naverage duration: ${formatDuration(ms / ended.length)}\naverage notes: ${(notes / ended.length).toFixed(1)}\n`,
  );
  return 0;
}
