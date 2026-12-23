import { clock, formatDuration, plural } from "./format.ts";
import { readIdFlag } from "./id-flag.ts";
import { listShifts, nowIso, type Incident, type Shift } from "./store.ts";
import { readPositiveIntFlag } from "./positive-int.ts";
import { readSinceFlag, readUntilFlag } from "./since-flag.ts";
import { isPinned } from "./pins.ts";
import { readTagFlag } from "./tag-flag.ts";

export function runReport(args: string[] = []): number {
  const parsedTag = readTagFlag(args);
  if (parsedTag === null) return 2;
  const tagFilter = parsedTag.tag;
  const parsedId = readIdFlag(args);
  if (parsedId === null) return 2;
  const wantedId = parsedId.id;
  const parsedSince = readSinceFlag(args);
  if (parsedSince === null) return 2;
  const since = parsedSince.since;
  const parsedUntil = readUntilFlag(args);
  if (parsedUntil === null) return 2;
  const until = parsedUntil.until;
  const last = readPositiveIntFlag(args, "--last", "last");
  if (last === null) return 2;
  const shifts = listShifts();
  const json = args.includes("--json");
  const pinnedOnly = args.includes("--pinned");
  const noIncidents = args.includes("--no-incidents");
  const noChecklist = args.includes("--no-checklist");
  if (args.includes("--all")) {
    if (shifts.length === 0) {
      process.stderr.write("no shifts yet\n");
      return 1;
    }
    if (json) {
      const reports = shifts.map((s) => JSON.parse(renderReport(s, tagFilter, true, since, until, last, pinnedOnly, noIncidents, noChecklist)) as unknown);
      process.stdout.write(`${JSON.stringify(reports)}\n`);
    } else {
      process.stdout.write(shifts.map((s) => renderReport(s, tagFilter, false, since, until, last, pinnedOnly, noIncidents, noChecklist)).join("\n"));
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
  process.stdout.write(args.includes("--brief") ? renderBrief(shift) : renderReport(shift, tagFilter, json, since, until, last, pinnedOnly, noIncidents, noChecklist));
  return 0;
}

function renderBrief(shift: Shift): string {
  const elapsed = Date.parse(shift.endedAt ?? nowIso()) - Date.parse(shift.startedAt);
  const state = shift.endedAt === null ? "open" : "ended";
  return `${shift.id} · ${plural(shift.notes.length, "note")} · ${formatDuration(elapsed)} · ${state}\n`;
}

function incidentLines(incidents: Incident[]): string[] {
  if (incidents.length === 0) return [];
  const rows = incidents.map((i) =>
    i.closedAt === null
      ? `- ${clock(i.openedAt)}-open ${i.title}`
      : `- ${clock(i.openedAt)}-${clock(i.closedAt)} ${i.title} (${formatDuration(Date.parse(i.closedAt) - Date.parse(i.openedAt))})`,
  );
  return ["", "## Incidents", ...rows];
}

function checklistLines(shift: Shift): string[] {
  const items = shift.checklist ?? [];
  if (items.length === 0) return [];
  return ["", "## Checklist", ...items.map((item) => `- [${item.done ? "x" : " "}] ${item.text}`)];
}

function renderReport(shift: Shift, tagFilter: string | undefined, json: boolean, since?: number, until?: number, last?: number, pinnedOnly = false, noIncidents = false, noChecklist = false): string {
  const candidates = pinnedOnly ? shift.notes.filter(isPinned) : shift.notes;
  const tagged =
    tagFilter === undefined
      ? candidates
      : candidates.filter((note) =>
          (note.tags ?? []).some((tag) => tag.toLowerCase() === tagFilter),
        );
  const inRange = tagged.filter((note) => {
    const at = Date.parse(note.at);
    return (since === undefined || at >= since) && (until === undefined || at < until);
  });
  const shownNotes = last === undefined ? inRange : inRange.slice(-last);
  const end = shift.endedAt ?? nowIso();
  const elapsed = new Date(end).getTime() - new Date(shift.startedAt).getTime();
  if (json) {
    const minutes = Math.floor(Math.max(0, elapsed) / 60_000);
    const { id, startedAt, endedAt, handoffTo } = shift;
    const notes = shownNotes;
    const handoff = handoffTo === undefined ? {} : { handoffTo };
    const incidents = shift.incidents === undefined || noIncidents ? {} : { incidents: shift.incidents };
    const checklist = shift.checklist === undefined || noChecklist ? {} : { checklist: shift.checklist };
    return `${JSON.stringify({ id, startedAt, endedAt, minutes, notes, ...handoff, ...incidents, ...checklist })}\n`;
  }
  const notes =
    shownNotes.length === 0
      ? ["- no notes"]
      : shownNotes.map((note) => {
          const tags = (note.tags ?? []).map((tag) => ` #${tag}`).join("");
          const mark = note.pinned ? " [pinned]" : "";
          const sev = note.sev === undefined ? "" : ` [sev${note.sev}]`;
          const link = note.link === undefined ? "" : ` (${note.link})`;
          return `- ${clock(note.at)}${mark}${sev} ${note.text}${link}${tags}`;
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
    ...(noChecklist ? [] : checklistLines(shift)),
    ...incidentLines(noIncidents ? [] : (shift.incidents ?? [])),
  ];
  return `${lines.join("\n")}\n`;
}
