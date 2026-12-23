import { clock } from "./format.ts";
import { listShifts } from "./store.ts";

export function runFirst(_args: string[] = []): number {
  const latest = listShifts().at(-1);
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const note = latest.notes[0];
  process.stdout.write(note === undefined ? "no notes\n" : `${clock(note.at)}  ${note.text}\n`);
  return 0;
}
