import { formatDuration, plural } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

const NO_OWNER = "(none)";

export function runStatsByOwner(): number {
  const shifts = listShifts();
  if (shifts.length === 0) {
    process.stdout.write("no shifts yet\n");
    return 0;
  }
  const now = new Date(nowIso()).getTime();
  const groups = new Map<string, { count: number; ms: number }>();
  for (const shift of shifts) {
    const key = shift.owner?.trim() || NO_OWNER;
    const end = shift.endedAt === null ? now : new Date(shift.endedAt).getTime();
    const group = groups.get(key) ?? { count: 0, ms: 0 };
    group.count += 1;
    group.ms += end - new Date(shift.startedAt).getTime();
    groups.set(key, group);
  }
  const rank = ([name]: [string, unknown]): number => (name === NO_OWNER ? 1 : 0);
  const rows = [...groups.entries()].sort(
    (a, b) => rank(a) - rank(b) || b[1].count - a[1].count || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0),
  );
  let out = "";
  for (const [name, { count, ms }] of rows) out += `${name}  ${plural(count, "shift")}  ${formatDuration(ms)}\n`;
  process.stdout.write(out);
  return 0;
}
