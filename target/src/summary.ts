import { plural } from "./format.ts";
import { listShifts } from "./store.ts";

export function runSummary(args: string[] = []): number {
  const shifts = listShifts();
  const incidents = shifts.flatMap((s) => s.incidents ?? []);
  const notes = shifts.reduce((sum, s) => sum + s.notes.length, 0);
  const open = incidents.filter((i) => i.closedAt === null).length;
  const handoffs = shifts.filter((s) => s.handoffTo !== undefined).length;
  if (args.includes("--json")) {
    const counts = {
      shifts: shifts.length,
      notes,
      incidents: incidents.length,
      openIncidents: open,
      handoffs,
    };
    process.stdout.write(`${JSON.stringify(counts)}\n`);
    return 0;
  }
  const parts = [
    plural(shifts.length, "shift"),
    plural(notes, "note"),
    `${plural(incidents.length, "incident")} (${open} open)`,
    plural(handoffs, "handoff"),
  ];
  process.stdout.write(`${parts.join(" · ")}\n`);
  return 0;
}
