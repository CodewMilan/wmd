import { clock, formatDuration } from "./format.ts";
import { listShifts, nowIso } from "./store.ts";

export function runReport(args: string[] = []): number {
  let tagFilter: string | undefined;
  const tagIndex = args.indexOf("--tag");
  if (tagIndex !== -1) {
    const value = args[tagIndex + 1];
    if (value === undefined || value.trim() === "") {
      process.stderr.write("tag value required\n");
      return 2;
    }
    tagFilter = value.trim().toLowerCase();
  }
  const shifts = listShifts();
  const shift = shifts[shifts.length - 1];
  if (!shift) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const shownNotes =
    tagFilter === undefined
      ? shift.notes
      : shift.notes.filter((note) =>
          (note.tags ?? []).some((tag) => tag.toLowerCase() === tagFilter),
        );
  const end = shift.endedAt ?? nowIso();
  const elapsed = new Date(end).getTime() - new Date(shift.startedAt).getTime();
  if (args.includes("--json")) {
    const minutes = Math.floor(Math.max(0, elapsed) / 60_000);
    const { id, startedAt, endedAt } = shift;
    const notes = shownNotes;
    process.stdout.write(`${JSON.stringify({ id, startedAt, endedAt, minutes, notes })}\n`);
    return 0;
  }
  const notes =
    shownNotes.length === 0
      ? ["- no notes"]
      : shownNotes.map((note) => {
          const tags = (note.tags ?? []).map((tag) => ` #${tag}`).join("");
          return `- ${clock(note.at)} ${note.text}${tags}`;
        });
  const lines = [
    `# Shift ${shift.id}`,
    `Started: ${shift.startedAt}`,
    `Ended: ${shift.endedAt ?? "still open"}`,
    `Duration: ${formatDuration(elapsed)}`,
    `Notes: ${shownNotes.length}`,
    "",
    ...notes,
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
  return 0;
}
