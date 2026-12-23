import { clock, formatDuration, plural } from "./format.ts";
import { nowIso, openShift } from "./store.ts";

export function runStatus(args: string[] = []): number {
  const json = args.includes("--json");
  const short = !json && args.includes("--short");
  const shift = openShift();
  if (args.includes("--id")) {
    if (!shift) {
      process.stderr.write("no open shift\n");
      return 1;
    }
    process.stdout.write(`${shift.id}\n`);
    return 0;
  }
  if (!shift) {
    const text = json ? JSON.stringify({ open: false }) : short ? "closed" : "no open shift";
    process.stdout.write(`${text}\n`);
    return 0;
  }
  const elapsed = new Date(nowIso()).getTime() - new Date(shift.startedAt).getTime();
  if (short) {
    process.stdout.write(`open ${formatDuration(elapsed)}\n`);
    return 0;
  }
  if (json) {
    const minutes = Math.floor(elapsed / 60000);
    const body = { open: true, id: shift.id, notes: shift.notes.length, minutes };
    process.stdout.write(`${JSON.stringify(shift.owner ? { ...body, owner: shift.owner } : body)}\n`);
    return 0;
  }
  const by = shift.owner ? ` · by ${shift.owner}` : "";
  process.stdout.write(
    `shift ${shift.id} · open · ${plural(shift.notes.length, "note")} · ${formatDuration(elapsed)}${by}\n`,
  );
  if (args.includes("--notes")) {
    process.stdout.write(shift.notes.map((n) => `${clock(n.at)}  ${n.text}\n`).join(""));
  }
  return 0;
}
