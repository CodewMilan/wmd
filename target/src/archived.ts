import { plural } from "./format.ts";
import { listArchived } from "./store.ts";

export function runArchived(_args: string[] = []): number {
  const lines = listArchived().map((s) => `${s.id}  ${plural(s.notes.length, "note")}\n`);
  process.stdout.write(lines.length === 0 ? "no archived shifts\n" : lines.join(""));
  return 0;
}
