import { formatDuration } from "./format.ts";
import { listShifts } from "./store.ts";

export function runAverage(args: string[] = []): number {
  const json = args.includes("--json");
  const ended = listShifts().filter((shift) => shift.endedAt !== null);
  if (ended.length === 0) {
    process.stdout.write(
      json
        ? `${JSON.stringify({ ended: 0, averageMinutes: null, averageNotes: null })}\n`
        : "no ended shifts\n",
    );
    return 0;
  }
  let ms = 0;
  let notes = 0;
  for (const shift of ended) {
    ms += new Date(shift.endedAt as string).getTime() - new Date(shift.startedAt).getTime();
    notes += shift.notes.length;
  }
  if (json) {
    const averageMinutes = Math.floor(ms / ended.length / 60000);
    const averageNotes = notes / ended.length;
    process.stdout.write(`${JSON.stringify({ ended: ended.length, averageMinutes, averageNotes })}\n`);
    return 0;
  }
  process.stdout.write(
    `ended shifts: ${ended.length}\naverage duration: ${formatDuration(ms / ended.length)}\naverage notes: ${(notes / ended.length).toFixed(1)}\n`,
  );
  return 0;
}
