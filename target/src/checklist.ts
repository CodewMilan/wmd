import { resolveNumbered } from "./note-number.ts";
import { openShift, saveShift } from "./store.ts";

const USAGE = "usage: nightkit checklist [add <text> | done <n>]\n";

function fail(message: string, code: number): number {
  process.stderr.write(message);
  return code;
}

function markDone(arg: string | undefined): number {
  const target = resolveNumbered(arg, "item", (shift) => shift.checklist?.length ?? 0);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const item = shift.checklist![n - 1];
  if (item.done) return fail(`item ${n} already done\n`, 1);
  item.done = true;
  saveShift(shift);
  process.stdout.write(`item ${n} done\n`);
  return 0;
}

export function runChecklist(args: string[]): number {
  if (args[0] === "done") return markDone(args[1]);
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
