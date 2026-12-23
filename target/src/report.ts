import { clock, formatDuration } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

export function runReport(args: string[] = []): number {
  const shifts = listShifts();
  const shift = shifts[shifts.length - 1];
  if (!shift) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const end = shift.endedAt ?? nowIso();
  const elapsed = new Date(end).getTime() - new Date(shift.startedAt).getTime();
  if (args.includes("--json")) {
    const minutes = Math.floor(Math.max(0, elapsed) / 60_000);
    const { id, startedAt, endedAt, notes } = shift;
    process.stdout.write(`${JSON.stringify({ id, startedAt, endedAt, minutes, notes })}\n`);
    return 0;
  }
  const notes =
    shift.notes.length === 0
      ? ["- no notes"]
      : shift.notes.map((note) => {
          const tags = (note.tags ?? []).map((tag) => ` #${tag}`).join("");
          return `- ${clock(note.at)} ${note.text}${tags}`;
        });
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
