import { readIdFlag } from "./id-flag.ts";
import { listShifts, type Shift } from "./store.ts";
import { readTagFlag } from "./tag-flag.ts";

export function csvField(value: string): string {
  return /[",\n\r]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}

export function runExport(args: string[] = []): number {
  if (!args.includes("--csv")) {
    process.stderr.write("export format required: --csv\n");
    return 2;
  }
  const parsedTag = readTagFlag(args);
  if (parsedTag === null) return 2;
  const tagFilter = parsedTag.tag;
  const parsedId = readIdFlag(args);
  if (parsedId === null) return 2;
  const shifts = listShifts();
  let latest = shifts[shifts.length - 1];
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  if (parsedId.id !== undefined) {
    latest = shifts.find((s) => s.id === parsedId.id);
    if (latest === undefined) {
      process.stderr.write(`unknown shift: ${parsedId.id}\n`);
      return 1;
    }
  }
  const all = args.includes("--all");
  const rowsOf = (shift: Shift): string[] =>
    shift.notes
      .filter(
        (n) =>
          tagFilter === undefined ||
          n.tags.some((t) => t.toLowerCase() === tagFilter),
      )
      .map((n) =>
        [
          ...(all ? [csvField(shift.id)] : []),
          csvField(n.at),
          csvField(n.text),
          csvField(n.tags.join(";")),
        ].join(","),
      );
  const header = all ? "shift,at,text,tags" : "at,text,tags";
  const rows = (all ? shifts : [latest]).flatMap(rowsOf);
  const lines = args.includes("--notes-only") ? rows : [header, ...rows];
  process.stdout.write(`${lines.join("\n")}\n`);
  return 0;
}
