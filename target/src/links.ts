import { clock } from "./format.ts";
import { listShifts } from "./store.ts";

export function runLinks(_args: string[] = []): number {
  const lines = listShifts().flatMap((shift) =>
    shift.notes
      .filter((n) => n.link !== undefined)
      .map((n) => `${shift.id}  ${clock(n.at)}  ${n.link}  ${n.text}\n`),
  );
  process.stdout.write(lines.length === 0 ? "no links\n" : lines.join(""));
  return 0;
}
