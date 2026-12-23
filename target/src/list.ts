import { plural } from "./format.ts";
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
  const openOnly = args.includes("--open");
  let limit: number | null = null;
  const limitIndex = args.indexOf("--limit");
  if (limitIndex !== -1) {
    const raw = args[limitIndex + 1];
    if (raw === undefined || !/^\d+$/.test(raw) || Number(raw) < 1 || !Number.isSafeInteger(Number(raw))) {
      return fail("limit must be a positive integer");
    }
    limit = Number(raw);
  }

  let shifts = listShifts();
  if (openOnly) {
    shifts = shifts.filter((s) => s.endedAt === null);
    if (shifts.length === 0) {
      process.stdout.write("no open shift\n");
      return 0;
    }
  } else if (shifts.length === 0) {
    process.stdout.write("no shifts yet\n");
    return 0;
  }
  if (tagFilter !== undefined) {
    shifts = shifts.filter((s) =>
      s.notes.some((note) => (note.tags ?? []).some((tag) => tag.toLowerCase() === tagFilter)),
    );
    if (shifts.length === 0) {
      process.stdout.write("no shifts match\n");
      return 0;
    }
  }
  if (limit !== null) {
    shifts = shifts.slice(-limit);
  }
  const lines = shifts.map(
    (s) => `${s.id}  ${plural(s.notes.length, "note")}  ${s.endedAt === null ? "open" : "ended"}\n`,
  );
  process.stdout.write(lines.join(""));
  return 0;
}
