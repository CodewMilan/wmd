import { clock, formatDuration } from "./format.ts";
import { listShifts, nowIso, type Shift } from "./store.ts";
import { readTagFlag } from "./tag-flag.ts";

export function runReport(args: string[] = []): number {
  const parsedTag = readTagFlag(args);
  if (parsedTag === null) return 2;
  const tagFilter = parsedTag.tag;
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
  const shifts = listShifts();
  const json = args.includes("--json");
  if (args.includes("--all")) {
    if (shifts.length === 0) {
      process.stderr.write("no shifts yet\n");
      return 1;
    }
    if (json) {
      const reports = shifts.map((s) => JSON.parse(renderReport(s, tagFilter, true)) as unknown);
      process.stdout.write(`${JSON.stringify(reports)}\n`);
    } else {
      process.stdout.write(shifts.map((s) => renderReport(s, tagFilter, false)).join("\n"));
    }
    return 0;
  }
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
  process.stdout.write(renderReport(shift, tagFilter, json));
  return 0;
}

function renderReport(shift: Shift, tagFilter: string | undefined, json: boolean): string {
  const shownNotes =
    tagFilter === undefined
      ? shift.notes
      : shift.notes.filter((note) =>
          (note.tags ?? []).some((tag) => tag.toLowerCase() === tagFilter),
        );
  const end = shift.endedAt ?? nowIso();
  const elapsed = new Date(end).getTime() - new Date(shift.startedAt).getTime();
  if (json) {
    const minutes = Math.floor(Math.max(0, elapsed) / 60_000);
    const { id, startedAt, endedAt, handoffTo } = shift;
    const notes = shownNotes;
    const handoff = handoffTo === undefined ? {} : { handoffTo };
    return `${JSON.stringify({ id, startedAt, endedAt, minutes, notes, ...handoff })}\n`;
  }
  const notes =
    shownNotes.length === 0
      ? ["- no notes"]
      : shownNotes.map((note) => {
          const tags = (note.tags ?? []).map((tag) => ` #${tag}`).join("");
          const mark = note.pinned ? " [pinned]" : "";
          return `- ${clock(note.at)}${mark} ${note.text}${tags}`;
        });
  const lines = [
    `# Shift ${shift.id}`,
    `Started: ${shift.startedAt}`,
    `Ended: ${shift.endedAt ?? "still open"}`,
    ...(shift.handoffTo === undefined ? [] : [`Handed to: ${shift.handoffTo}`]),
    `Duration: ${formatDuration(elapsed)}`,
    `Notes: ${shownNotes.length}`,
    "",
    ...notes,
  ];
  return `${lines.join("\n")}\n`;
}
