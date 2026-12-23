import { nowIso, openShift, saveShift } from "./store.ts";

const USAGE = "usage: nightkit incident open <title> | close <n>\n";

export function runIncident(args: string[]): number {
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
