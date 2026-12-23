import { clock } from "./format.ts";
import { listShifts } from "./store.ts";
import { readTagFlag } from "./tag-flag.ts";

export function runSearch(args: string[] = []): number {
  const parsed = readTagFlag(args);
  if (parsed === null) return 2;
  const query = parsed.rest.join(" ");
  if (query.trim() === "" && parsed.tag === undefined) {
    process.stderr.write("search query required\n");
    return 2;
  }
  const needle = query.toLowerCase();
  const lines: string[] = [];
  for (const shift of listShifts()) {
    for (const note of shift.notes) {
      if (note.text.toLowerCase().includes(needle) && (parsed.tag === undefined || note.tags.includes(parsed.tag))) {
        lines.push(`${shift.id}  ${clock(note.at)}  ${note.text}\n`);
      }
    }
  }
  process.stdout.write(lines.length === 0 ? "no matches\n" : lines.join(""));
  return 0;
}
