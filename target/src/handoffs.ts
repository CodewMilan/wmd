import { listShifts } from "./store.ts";

export function runHandoffs(_args: string[] = []): number {
  const lines = listShifts()
    .filter((s) => s.handoffTo !== undefined)
    .map((s) => `${s.id}  -> ${s.handoffTo}\n`);
  process.stdout.write(lines.length === 0 ? "no handoffs yet\n" : lines.join(""));
  return 0;
}
