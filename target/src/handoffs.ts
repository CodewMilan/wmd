import { plural } from "./format.ts";
import { listShifts } from "./store.ts";
import { readToFlag } from "./to-flag.ts";

export function runHandoffs(args: string[] = []): number {
  const flag = readToFlag(args);
  if (flag === null) return 2;
  const matching = listShifts()
    .filter((s) => s.handoffTo !== undefined)
    .filter((s) => flag.to === undefined || s.handoffTo?.toLowerCase() === flag.to);
  const handoffs = args.includes("--last") ? matching.slice(-1) : matching;
  if (args.includes("--count")) {
    process.stdout.write(`${plural(handoffs.length, "handoff")}\n`);
    return 0;
  }
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify(handoffs.map((s) => ({ id: s.id, to: s.handoffTo })))}\n`);
    return 0;
  }
  const lines = handoffs.map((s) => `${s.id}  -> ${s.handoffTo}\n`);
  const empty = flag.to === undefined ? "no handoffs yet\n" : "no handoffs match\n";
  process.stdout.write(lines.length === 0 ? empty : lines.join(""));
  return 0;
}
