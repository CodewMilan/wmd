import { clock } from "./format.ts";
import { parsePositiveInt } from "./positive-int.ts";
import { listShifts } from "./store.ts";

export function runTail(args: string[] = []): number {
  const json = args.includes("--json");
  const all = args.includes("--all");
  const rest = args.filter((a) => a !== "--json" && a !== "--all");
  const count = all ? Infinity : rest[0] === undefined ? 5 : parsePositiveInt(rest[0]);
  if (count === null) {
    process.stderr.write("n must be a positive integer\n");
    return 2;
  }
  const latest = listShifts().at(-1);
  if (latest === undefined) {
    process.stderr.write("no shifts yet\n");
    return 1;
  }
  const notes = all ? latest.notes : latest.notes.slice(-count);
  if (json) {
    process.stdout.write(`${JSON.stringify(notes.map((n) => ({ at: n.at, text: n.text })))}\n`);
    return 0;
  }
  process.stdout.write(notes.length === 0 ? "no notes\n" : notes.map((n) => `${clock(n.at)}  ${n.text}\n`).join(""));
  return 0;
}
