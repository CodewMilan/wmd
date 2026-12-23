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

function runAllIncidents(mode: "all" | "open" | "closed"): number {
  const label = mode === "all" ? "no incidents\n" : `no ${mode} incidents\n`;
  const lines = listShifts().flatMap((shift) =>
    (shift.incidents ?? [])
      .map((i, idx) => ({ i, n: idx + 1 }))
      .filter(({ i }) => mode === "all" || (i.closedAt === null) === (mode === "open"))
      .map(({ i, n }) => `${shift.id}  ${describe(i, n)}`),
  );
  process.stdout.write(lines.length === 0 ? label : lines.join(""));
  return 0;
}

export function runIncidents(args: string[] = []): number {
  if (args.includes("--all")) return runAllIncidents("all");
  if (args.includes("--open")) return runAllIncidents("open");
  if (args.includes("--closed")) return runAllIncidents("closed");
  const latest = listShifts().at(-1);
  if (!latest) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const incidents = latest.incidents ?? [];
  if (args.includes("--count")) {
    const open = incidents.filter((i) => i.closedAt === null).length;
    process.stdout.write(`${open} open, ${incidents.length - open} closed\n`);
    return 0;
  }
  if (args.includes("--latest")) {
    process.stdout.write(incidents.length === 0 ? "no incidents\n" : describe(incidents[incidents.length - 1], incidents.length));
    return 0;
  }
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify(incidents)}\n`);
    return 0;
  }
  process.stdout.write(
    incidents.length === 0 ? "no incidents\n" : incidents.map((i, idx) => describe(i, idx + 1)).join(""),
  );
  return 0;
}
