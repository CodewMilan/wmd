import { listShifts } from "./store.ts";

export function dumpText(): string {
  const shifts = listShifts().sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return `${JSON.stringify(shifts, null, 2)}\n`;
}

export function runDump(_args: string[] = []): number {
  process.stdout.write(dumpText());
  return 0;
}
