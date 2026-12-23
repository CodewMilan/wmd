import { listShifts } from "./store.ts";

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
  const rows = latest.notes.map((n) =>
    [csvField(n.at), csvField(n.text), csvField(n.tags.join(";"))].join(","),
  );
  process.stdout.write(`${["at,text,tags", ...rows].join("\n")}\n`);
  return 0;
}
