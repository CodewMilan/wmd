import { clock } from "./format.ts";
import { listShifts } from "./store.ts";

export function runSearch(args: string[] = []): number {
  const query = args.join(" ");
  if (query.trim() === "") {
    process.stderr.write("search query required\n");
    return 2;
  }
  const needle = query.toLowerCase();
  const lines: string[] = [];
  for (const shift of listShifts()) {
    for (const note of shift.notes) {
      if (note.text.toLowerCase().includes(needle)) {
        lines.push(`${shift.id}  ${clock(note.at)}  ${note.text}\n`);
      }
    }
  }
  process.stdout.write(lines.length === 0 ? "no matches\n" : lines.join(""));
  return 0;
}
