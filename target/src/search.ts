import { clock } from "./format.ts";
import { listShifts } from "./store.ts";

export function runSearch(args: string[] = []): number {
  const query = args.join(" ");
  if (args.length === 0 || query === "") {
    process.stderr.write("search query required\n");
    return 2;
  }
  const needle = query.toLowerCase();
  let out = "";
  for (const shift of listShifts()) {
    for (const note of shift.notes) {
      if (note.text.toLowerCase().includes(needle)) {
        out += `${shift.id}  ${clock(note.at)}  ${note.text}\n`;
      }
    }
  }
  process.stdout.write(out === "" ? "no matches\n" : out);
  return 0;
}
