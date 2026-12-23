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
  let wantedId: string | undefined;
  const idIndex = args.indexOf("--id");
  if (idIndex !== -1) {
    const value = args[idIndex + 1];
    if (value === undefined || value.trim() === "" || value.startsWith("--")) {
      process.stderr.write("id value required\n");
      return 2;
    }
    wantedId = value.trim();
  }
  let sinceMs: number | undefined;
  const sinceIndex = args.indexOf("--since");
  if (sinceIndex !== -1) {
    const value = args[sinceIndex + 1];
    const parsed = value === undefined ? Number.NaN : Date.parse(value.trim());
    if (value === undefined || value.trim() === "" || Number.isNaN(parsed)) {
      process.stderr.write("invalid --since value\n");
      return 2;
    }
    sinceMs = parsed;
  }
  const shifts = listShifts();
  let shift = shifts[shifts.length - 1];
  if (wantedId !== undefined) {
    shift = shifts.find((s) => s.id === wantedId);
    if (!shift) {
      process.stderr.write(`unknown shift: ${wantedId}\n`);
      return 1;
    }
  }
  if (!shift) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const shownNotes = shift.notes.filter(
    (note) =>
      (tagFilter === undefined ||
        (note.tags ?? []).some((tag) => tag.toLowerCase() === tagFilter)) &&
      (sinceMs === undefined || Date.parse(note.at) >= sinceMs),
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
