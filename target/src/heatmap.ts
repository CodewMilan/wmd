import { listShifts } from "./store.ts";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function runHeatmap(_args: string[] = []): number {
  const counts = new Array<number>(7).fill(0);
  for (const shift of listShifts()) {
    for (const note of shift.notes) counts[(new Date(note.at).getUTCDay() + 6) % 7] += 1;
  }
  process.stdout.write(DAYS.map((day, i) => `${day}  ${counts[i]}\n`).join(""));
  return 0;
}
