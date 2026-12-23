import { clock, formatDuration } from "./format.ts";
import { listShifts } from "./store.ts";
import type { Incident } from "./store.ts";

function describe(incident: Incident, n: number): string {
  if (incident.closedAt === null) {
    return `#${n} open since ${clock(incident.openedAt)} · ${incident.title}\n`;
  }
  const span = `${clock(incident.openedAt)}-${clock(incident.closedAt)}`;
  const ms = Date.parse(incident.closedAt) - Date.parse(incident.openedAt);
  return `#${n} closed ${span} (${formatDuration(ms)}) · ${incident.title}\n`;
}

export function runIncidents(_args: string[] = []): number {
  const latest = listShifts().at(-1);
  if (!latest) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const incidents = latest.incidents ?? [];
  process.stdout.write(
    incidents.length === 0 ? "no incidents\n" : incidents.map((i, idx) => describe(i, idx + 1)).join(""),
  );
  return 0;
}
