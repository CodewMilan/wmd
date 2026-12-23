import { plural } from "./format.ts";
import { readLimitFlag } from "./limit-flag.ts";
import { readOnFlag } from "./on-flag.ts";
import { readOwnerFlag } from "./owner-flag.ts";
import { readSinceFlag } from "./since-flag.ts";
import { readPositiveIntFlag } from "./positive-int.ts";
import { listShifts, nowIso } from "./store.ts";
import { readTagFlag } from "./tag-flag.ts";

export function runList(args: string[] = []): number {
  const parsedTag = readTagFlag(args);
  if (parsedTag === null) return 2;
  const tagFilter = parsedTag.tag;
  const parsedOwner = readOwnerFlag(args);
  if (parsedOwner === null) return 2;
  const ownerFilter = parsedOwner.owner;
  const parsedSince = readSinceFlag(args);
  if (parsedSince === null) return 2;
  const since = parsedSince.since;
  const parsedOn = readOnFlag(args);
  if (parsedOn === null) return 2;
  const on = parsedOn.on;
  const openOnly = args.includes("--open");
  const endedOnly = args.includes("--ended");
  const parsedLimit = readLimitFlag(args);
  if (parsedLimit === null) return 2;
  const limit = parsedLimit ?? null;
  const minNotes = readPositiveIntFlag(args, "--min-notes", "min-notes");
  if (minNotes === null) return 2;

  const json = args.includes("--json");
  const count = args.includes("--count");
  const empty = (message: string): number => {
    if (count) process.stdout.write(`${plural(0, "shift")}\n`);
    else process.stdout.write(json ? "[]\n" : `${message}\n`);
    return 0;
  };

  let shifts = listShifts();
  if (openOnly) {
    shifts = shifts.filter((s) => s.endedAt === null);
    if (shifts.length === 0) return empty("no open shift");
  } else if (endedOnly) {
    shifts = shifts.filter((s) => s.endedAt !== null);
    if (shifts.length === 0) return empty("no ended shifts");
  } else if (shifts.length === 0) {
    return empty("no shifts yet");
  }
  if (tagFilter !== undefined) {
    shifts = shifts.filter((s) =>
      s.notes.some((note) => (note.tags ?? []).some((tag) => tag.toLowerCase() === tagFilter)),
    );
    if (shifts.length === 0) return empty("no shifts match");
  }
  if (ownerFilter !== undefined) {
    shifts = shifts.filter((s) => s.owner?.toLowerCase() === ownerFilter);
    if (shifts.length === 0) return empty("no shifts match");
  }
  if (since !== undefined) {
    shifts = shifts.filter((s) => Date.parse(s.startedAt) >= since);
    if (shifts.length === 0) return empty("no shifts match");
  }
  if (minNotes !== undefined) {
    shifts = shifts.filter((s) => s.notes.length >= minNotes);
    if (shifts.length === 0) return empty("no shifts match");
  }
  const days = [on, args.includes("--today") ? nowIso().slice(0, 10) : undefined].filter((d) => d !== undefined);
  if (days.length > 0) {
    shifts = shifts.filter((s) => days.every((d) => s.startedAt.slice(0, 10) === d));
    if (shifts.length === 0) return empty("no shifts match");
  }
  if (args.includes("--first")) shifts = shifts.slice(0, 1);
  else if (args.includes("--last")) shifts = shifts.slice(-1);
  if (limit !== null) {
    shifts = shifts.slice(-limit);
  }
  if (args.includes("--reverse")) {
    shifts = [...shifts].reverse();
  }
  if (count) {
    process.stdout.write(`${plural(shifts.length, "shift")}\n`);
    return 0;
  }
  if (json) {
    const summaries = shifts.map((s) => ({
      id: s.id,
      startedAt: s.startedAt,
      endedAt: s.endedAt,
      notes: s.notes.length,
      open: s.endedAt === null,
    }));
    process.stdout.write(`${JSON.stringify(summaries)}\n`);
    return 0;
  }
  const lines = shifts.map(
    (s) => `${s.id}  ${plural(s.notes.length, "note")}  ${s.endedAt === null ? "open" : "ended"}\n`,
  );
  process.stdout.write(lines.join(""));
  return 0;
}
