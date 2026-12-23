import { clock, plural } from "./format.ts";
import { listShifts } from "./store.ts";

export function runLongest(_args: string[] = []): number {
  let best: { id: string; at: string; text: string } | undefined;
  for (const shift of listShifts()) {
    for (const note of shift.notes) {
      const longer = best === undefined || note.text.length > best.text.length;
      const earlier = best !== undefined && note.text.length === best.text.length && note.at < best.at;
      if (longer || earlier) best = { id: shift.id, at: note.at, text: note.text };
    }
  }
  if (best === undefined) {
    process.stdout.write("no notes yet\n");
    return 0;
  }
  process.stdout.write(`${best.id}  ${clock(best.at)}  ${best.text} (${plural(best.text.length, "char")})\n`);
  return 0;
}
