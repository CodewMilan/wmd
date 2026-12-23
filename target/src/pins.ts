import { clock } from "./format.ts";
import { listShifts } from "./store.ts";

export function runPins(_args: string[] = []): number {
  const lines = listShifts().flatMap((shift) =>
    shift.notes.filter((n) => n.pinned).map((n) => `${shift.id}  ${clock(n.at)}  ${n.text}\n`),
  );
  process.stdout.write(lines.length === 0 ? "no pinned notes\n" : lines.join(""));
  return 0;
}
