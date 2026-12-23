import { listShifts } from "./store.ts";

export function runDump(_args: string[] = []): number {
  const shifts = listShifts().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  process.stdout.write(`${JSON.stringify(shifts, null, 2)}\n`);
  return 0;
}
