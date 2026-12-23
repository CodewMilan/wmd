import { formatDuration } from "./format.ts";
import { listShifts } from "./store.ts";

export function runMttr(_args: string[] = []): number {
  const durations = listShifts()
    .flatMap((shift) => shift.incidents ?? [])
    .filter((incident) => incident.closedAt !== null)
    .map((incident) => Date.parse(incident.closedAt as string) - Date.parse(incident.openedAt));
  if (durations.length === 0) {
    process.stdout.write("no closed incidents\n");
    return 0;
  }
  const mean = durations.reduce((sum, ms) => sum + ms, 0) / durations.length;
  process.stdout.write(`incidents closed: ${durations.length}\nmean time to resolve: ${formatDuration(mean)}\n`);
  return 0;
}
