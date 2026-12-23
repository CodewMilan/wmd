import { clock } from "./format.ts";
import { listShifts } from "./store.ts";
import { readTagFlag } from "./tag-flag.ts";

export function runSearch(args: string[] = []): number {
  const json = args.includes("--json");
  const parsed = readTagFlag(args.filter((arg) => arg !== "--json"));
  if (parsed === null) return 2;
  const query = parsed.rest.join(" ");
  if (query.trim() === "" && parsed.tag === undefined) {
    process.stderr.write("search query required\n");
    return 2;
  }
  const needle = query.toLowerCase();
  const matches: { shift: string; at: string; text: string; tags: string[] }[] = [];
  for (const shift of listShifts()) {
    for (const note of shift.notes) {
      if (note.text.toLowerCase().includes(needle) && (parsed.tag === undefined || note.tags.includes(parsed.tag))) {
        matches.push({ shift: shift.id, at: note.at, text: note.text, tags: note.tags });
      }
    }
  }
  if (json) {
    process.stdout.write(`${JSON.stringify(matches)}\n`);
    return 0;
  }
  const lines = matches.map((m) => `${m.shift}  ${clock(m.at)}  ${m.text}\n`);
  process.stdout.write(lines.length === 0 ? "no matches\n" : lines.join(""));
  return 0;
}
