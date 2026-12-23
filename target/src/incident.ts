import { formatDuration } from "./format.ts";
import { resolveNumbered } from "./note-number.ts";
import { nowIso, openShift, saveShift } from "./store.ts";
import type { Incident, Shift } from "./store.ts";

const USAGE = "usage: nightkit incident open <title> | close <n>\n";

type OpenIncident = { shift: Shift; n: number; incident: Incident } | { code: number };

/** Resolve an open (not closed) incident by number, reporting errors on stderr. */
function resolveOpenIncident(arg: string | undefined): OpenIncident {
  const target = resolveNumbered(arg, "incident", (shift) => shift.incidents?.length ?? 0);
  if ("code" in target) return target;
  const { shift, n } = target;
  const incident = shift.incidents![n - 1];
  if (incident.closedAt !== null) {
    process.stderr.write(`incident ${n} already closed\n`);
    return { code: 1 };
  }
  return { shift, n, incident };
}

function closeIncident(arg: string | undefined): number {
  const target = resolveOpenIncident(arg);
  if ("code" in target) return target.code;
  const { shift, n, incident } = target;
  incident.closedAt = nowIso();
  saveShift(shift);
  const ms = Date.parse(incident.closedAt) - Date.parse(incident.openedAt);
  process.stdout.write(`incident ${n} closed after ${formatDuration(ms)}\n`);
  return 0;
}

function ackIncident(arg: string | undefined): number {
  const target = resolveOpenIncident(arg);
  if ("code" in target) return target.code;
  const { shift, n, incident } = target;
  if (incident.ackedAt !== undefined) {
    process.stderr.write(`incident ${n} already acknowledged\n`);
    return 1;
  }
  incident.ackedAt = nowIso();
  saveShift(shift);
  process.stdout.write(`incident ${n} acknowledged\n`);
  return 0;
}

function reopenIncident(arg: string | undefined): number {
  const target = resolveNumbered(arg, "incident", (shift) => shift.incidents?.length ?? 0);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const incident = shift.incidents![n - 1];
  if (incident.closedAt === null) {
    process.stderr.write(`incident ${n} is open\n`);
    return 1;
  }
  incident.closedAt = null;
  saveShift(shift);
  process.stdout.write(`incident ${n} reopened\n`);
  return 0;
}

/** Join title words; report and return null when the title is empty. */
function requireTitle(words: string[]): string | null {
  const title = words.join(" ");
  if (title.trim() !== "") return title;
  process.stderr.write("incident title required\n");
  return null;
}

function renameIncident(args: string[]): number {
  const target = resolveNumbered(args[0], "incident", (shift) => shift.incidents?.length ?? 0);
  if ("code" in target) return target.code;
  const title = requireTitle(args.slice(1));
  if (title === null) return 2;
  const { shift, n } = target;
  shift.incidents![n - 1].title = title;
  saveShift(shift);
  process.stdout.write(`incident ${n} renamed: ${title}\n`);
  return 0;
}

export function runIncident(args: string[]): number {
  if (args[0] === "close") return closeIncident(args[1]);
  if (args[0] === "rename") return renameIncident(args.slice(1));
  if (args[0] === "ack") return ackIncident(args[1]);
  if (args[0] === "reopen") return reopenIncident(args[1]);
  if (args[0] !== "open") {
    process.stderr.write(USAGE);
    return 2;
  }
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const title = requireTitle(args.slice(1));
  if (title === null) return 2;
  shift.incidents ??= [];
  shift.incidents.push({ title, openedAt: nowIso(), closedAt: null });
  saveShift(shift);
  process.stdout.write(`incident ${shift.incidents.length} opened: ${title}\n`);
  return 0;
}
