import { formatDuration, plural } from "./format.ts";
import { nowIso, openShift } from "./store.ts";

export function runStatus(args: string[] = []): number {
  const json = args.includes("--json");
  const shift = openShift();
  if (!shift) {
    process.stdout.write(json ? `${JSON.stringify({ open: false })}\n` : "no open shift\n");
    return 0;
  }
  const elapsed = new Date(nowIso()).getTime() - new Date(shift.startedAt).getTime();
  if (json) {
    const minutes = Math.floor(elapsed / 60000);
    process.stdout.write(
      `${JSON.stringify({ open: true, id: shift.id, notes: shift.notes.length, minutes })}\n`,
    );
    return 0;
  }
  const by = shift.owner ? ` · by ${shift.owner}` : "";
  process.stdout.write(
    `shift ${shift.id} · open · ${plural(shift.notes.length, "note")} · ${formatDuration(elapsed)}${by}\n`,
  );
  return 0;
}
