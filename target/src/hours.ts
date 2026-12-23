import { listShifts } from "./store.ts";

export function runHours(_args: string[] = []): number {
  const counts = new Array<number>(24).fill(0);
  for (const shift of listShifts()) {
    for (const note of shift.notes) counts[new Date(note.at).getUTCHours()] += 1;
  }
  const lines = counts.flatMap((n, hour) => (n > 0 ? [`${String(hour).padStart(2, "0")}:00  ${n}\n`] : []));
  process.stdout.write(lines.length > 0 ? lines.join("") : "no notes yet\n");
  return 0;
}
