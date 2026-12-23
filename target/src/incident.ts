import { formatDuration } from "./format.ts";
import { resolveNumbered } from "./note-number.ts";
import { nowIso, openShift, saveShift } from "./store.ts";

const USAGE = "usage: nightkit incident open <title> | close <n>\n";

function closeIncident(arg: string | undefined): number {
  const target = resolveNumbered(arg, "incident", (shift) => shift.incidents?.length ?? 0);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const incident = shift.incidents![n - 1];
  if (incident.closedAt !== null) {
    process.stderr.write(`incident ${n} already closed\n`);
    return 1;
  }
  incident.closedAt = nowIso();
  saveShift(shift);
  const ms = Date.parse(incident.closedAt) - Date.parse(incident.openedAt);
  process.stdout.write(`incident ${n} closed after ${formatDuration(ms)}\n`);
  return 0;
}

export function runIncident(args: string[]): number {
  if (args[0] === "close") return closeIncident(args[1]);
  if (args[0] !== "open") {
    process.stderr.write(USAGE);
    return 2;
  }
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return 1;
  }
  const title = args.slice(1).join(" ");
  if (title.trim() === "") {
    process.stderr.write("incident title required\n");
    return 2;
  }
  shift.incidents ??= [];
  shift.incidents.push({ title, openedAt: nowIso(), closedAt: null });
  saveShift(shift);
  process.stdout.write(`incident ${shift.incidents.length} opened: ${title}\n`);
  return 0;
}
