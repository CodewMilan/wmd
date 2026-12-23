import { openShift, saveShift } from "./store.ts";

const USAGE = "usage: nightkit checklist [add <text> | done <n>]\n";

function fail(message: string, code: number): number {
  process.stderr.write(message);
  return code;
}

export function runChecklist(args: string[]): number {
  if (args[0] !== "add") return fail(USAGE, 2);
  const shift = openShift();
  if (!shift) return fail("no open shift\n", 1);
  const text = args.slice(1).join(" ");
  if (text.trim() === "") return fail("item text required\n", 2);
  shift.checklist ??= [];
  shift.checklist.push({ text, done: false });
  saveShift(shift);
  process.stdout.write(`item ${shift.checklist.length} added: ${text}\n`);
  return 0;
}
