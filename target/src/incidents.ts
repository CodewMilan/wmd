import { clock, formatDuration } from "./format.ts";
import { listShifts } from "./store.ts";
import type { Incident } from "./store.ts";

function describe(incident: Incident, n: number): string {
  if (incident.closedAt === null) {
    const acked = incident.ackedAt === undefined ? "" : ` (acked ${clock(incident.ackedAt)})`;
    return `#${n} open since ${clock(incident.openedAt)}${acked} · ${incident.title}\n`;
  }
  const span = `${clock(incident.openedAt)}-${clock(incident.closedAt)}`;
  const ms = Date.parse(incident.closedAt) - Date.parse(incident.openedAt);
  return `#${n} closed ${span} (${formatDuration(ms)}) · ${incident.title}\n`;
}

function runAllIncidents(): number {
  const lines = listShifts().flatMap((shift) =>
    (shift.incidents ?? []).map((i, idx) => `${shift.id}  ${describe(i, idx + 1)}`),
  );
  process.stdout.write(lines.length === 0 ? "no incidents\n" : lines.join(""));
  return 0;
}

export function runIncidents(args: string[] = []): number {
  if (args.includes("--all")) return runAllIncidents();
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
