import { clock } from "./format.ts";
import { parsePositiveInt } from "./positive-int.ts";
import { listShifts } from "./store.ts";

export function runTail(args: string[] = []): number {
  const count = args[0] === undefined ? 5 : parsePositiveInt(args[0]);
  if (count === null) {
    process.stderr.write("n must be a positive integer\n");
    return 2;
  }
  const latest = listShifts().at(-1);
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const notes = latest.notes.slice(-count);
  process.stdout.write(notes.length === 0 ? "no notes\n" : notes.map((n) => `${clock(n.at)}  ${n.text}\n`).join(""));
  return 0;
}
