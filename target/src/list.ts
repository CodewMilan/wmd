import { plural } from "./format.ts";
import { parsePositiveInt } from "./positive-int.ts";
import { readOwnerFlag } from "./owner-flag.ts";
import { listShifts } from "./store.ts";
import { readTagFlag } from "./tag-flag.ts";

function fail(message: string): number {
  process.stderr.write(`${message}\n`);
  return 2;
}

export function runList(args: string[] = []): number {
  const parsedTag = readTagFlag(args);
  if (parsedTag === null) return 2;
  const tagFilter = parsedTag.tag;
  const parsedOwner = readOwnerFlag(args);
  if (parsedOwner === null) return 2;
  const ownerFilter = parsedOwner.owner;
  const openOnly = args.includes("--open");
  let limit: number | null = null;
  const limitIndex = args.indexOf("--limit");
  if (limitIndex !== -1) {
    const raw = args[limitIndex + 1];
    limit = parsePositiveInt(raw);
    if (limit === null) return fail("limit must be a positive integer");
  }

  const json = args.includes("--json");
  const empty = (message: string): number => {
    process.stdout.write(json ? "[]\n" : `${message}\n`);
    return 0;
  };

  let shifts = listShifts();
  if (openOnly) {
    shifts = shifts.filter((s) => s.endedAt === null);
    if (shifts.length === 0) return empty("no open shift");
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
  if (limit !== null) {
    shifts = shifts.slice(-limit);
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
