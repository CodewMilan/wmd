import { listShifts } from "./store.ts";
import { readToFlag } from "./to-flag.ts";

export function runHandoffs(args: string[] = []): number {
  const flag = readToFlag(args);
  if (flag === null) return 2;
  const lines = listShifts()
    .filter((s) => s.handoffTo !== undefined)
    .filter((s) => flag.to === undefined || s.handoffTo?.toLowerCase() === flag.to)
    .map((s) => `${s.id}  -> ${s.handoffTo}\n`);
  const empty = flag.to === undefined ? "no handoffs yet\n" : "no handoffs match\n";
  process.stdout.write(lines.length === 0 ? empty : lines.join(""));
  return 0;
}
