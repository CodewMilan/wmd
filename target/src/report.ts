import { clock, formatDuration } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

export function runReport(): number {
  const shifts = listShifts();
  const shift = shifts[shifts.length - 1];
  if (!shift) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const end = shift.endedAt ?? nowIso();
  const elapsed = new Date(end).getTime() - new Date(shift.startedAt).getTime();
  const notes =
    shift.notes.length === 0
      ? ["- no notes"]
      : shift.notes.map((note) => `- ${clock(note.at)} ${note.text}`);
  const lines = [
    `# Shift ${shift.id}`,
    `Started: ${shift.startedAt}`,
    `Ended: ${shift.endedAt ?? "still open"}`,
    `Duration: ${formatDuration(elapsed)}`,
    `Notes: ${shift.notes.length}`,
    "",
    ...notes,
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
  return 0;
}
