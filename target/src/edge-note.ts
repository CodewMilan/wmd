import { clock } from "./format.ts";
import { listShifts } from "./store.ts";

type Shift = ReturnType<typeof listShifts>[number];
type Note = Shift["notes"][number];

// Prints one note of the latest shift, picked by `pick`.
export function printLatestShiftNote(pick: (notes: Note[]) => Note | undefined): number {
  const latest = listShifts().at(-1);
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const note = pick(latest.notes);
  process.stdout.write(note === undefined ? "no notes\n" : `${clock(note.at)}  ${note.text}\n`);
  return 0;
}
