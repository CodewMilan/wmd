import { listShifts, type Shift } from "./store.ts";

export function csvField(value: string): string {
  return /[",\n\r]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}

export function runExport(args: string[] = []): number {
  if (!args.includes("--csv")) {
    process.stderr.write("export format required: --csv\n");
    return 2;
  }
  const shifts = listShifts();
  const latest = shifts[shifts.length - 1];
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const all = args.includes("--all");
  const rowsOf = (shift: Shift): string[] =>
    shift.notes.map((n) =>
      [...(all ? [csvField(shift.id)] : []), csvField(n.at), csvField(n.text), csvField(n.tags.join(";"))].join(","),
    );
  const header = all ? "shift,at,text,tags" : "at,text,tags";
  const rows = (all ? shifts : [latest]).flatMap(rowsOf);
  process.stdout.write(`${[header, ...rows].join("\n")}\n`);
  return 0;
}
