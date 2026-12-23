import { formatDuration } from "./format.ts";
import { listShifts } from "./store.ts";

export function runMttr(args: string[] = []): number {
  const durations = listShifts()
    .flatMap((shift) => shift.incidents ?? [])
    .filter((incident) => incident.closedAt !== null)
    .map((incident) => Date.parse(incident.closedAt as string) - Date.parse(incident.openedAt));
  const json = args.includes("--json");
  if (durations.length === 0) {
    process.stdout.write(json ? '{"closed":0,"meanMinutes":null}\n' : "no closed incidents\n");
    return 0;
  }
  const mean = durations.reduce((sum, ms) => sum + ms, 0) / durations.length;
  if (json) {
    process.stdout.write(`${JSON.stringify({ closed: durations.length, meanMinutes: Math.floor(mean / 60_000) })}\n`);
    return 0;
  }
  process.stdout.write(`incidents closed: ${durations.length}\nmean time to resolve: ${formatDuration(mean)}\n`);
  return 0;
}
