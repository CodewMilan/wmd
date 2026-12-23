import { plural } from "./format.ts";
import { resolveNumbered } from "./note-number.ts";
import { listShifts, openShift, saveShift } from "./store.ts";

const USAGE = "usage: nightkit checklist [add <text> | done <n|--all> | clear]\n";

function fail(message: string, code: number): number {
  process.stderr.write(message);
  return code;
}

function setDone(arg: string | undefined, done: boolean): number {
  const target = resolveNumbered(arg, "item", (shift) => shift.checklist?.length ?? 0);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const item = shift.checklist![n - 1];
  if (item.done === done) return fail(done ? `item ${n} already done\n` : `item ${n} is not done\n`, 1);
  item.done = done;
  saveShift(shift);
  process.stdout.write(done ? `item ${n} done\n` : `item ${n} reopened\n`);
  return 0;
}

function removeItem(arg: string | undefined): number {
  const target = resolveNumbered(arg, "item", (shift) => shift.checklist?.length ?? 0);
  if ("code" in target) return target.code;
  const { shift, n } = target;
  const [item] = shift.checklist!.splice(n - 1, 1);
  saveShift(shift);
  process.stdout.write(`item ${n} removed: ${item.text}\n`);
  return 0;
}

function listItems(mode: "text" | "json" | "count" | "open"): number {
  const latest = listShifts().at(-1);
  if (latest === undefined) return fail("no shifts yet\n", 1);
  const items = latest.checklist ?? [];
  if (mode === "count") {
    process.stdout.write(`${items.filter((item) => item.done).length}/${items.length} done\n`);
    return 0;
  }
  if (mode === "json") {
    process.stdout.write(`${JSON.stringify(items)}\n`);
    return 0;
  }
  const lines = items.map((item, i) => (mode === "open" && item.done ? "" : `[${item.done ? "x" : " "}] ${i + 1} ${item.text}\n`));
  const empty = mode === "open" ? "no open items\n" : "no checklist items\n";
  const text = lines.join("");
  process.stdout.write(text === "" ? empty : text);
  return 0;
}
function clearDone(): number {
  const shift = openShift();
  if (!shift) return fail("no open shift\n", 1);
  const items = shift.checklist ?? [];
  const kept = items.filter((item) => !item.done);
  shift.checklist = kept;
  saveShift(shift);
  process.stdout.write(`cleared ${plural(items.length - kept.length, "item")}\n`);
  return 0;
}

function doneAll(): number {
  const shift = openShift();
  if (!shift) return fail("no open shift\n", 1);
  const open = (shift.checklist ?? []).filter((item) => !item.done);
  for (const item of open) item.done = true;
  if (open.length > 0) saveShift(shift);
  process.stdout.write(`marked ${plural(open.length, "item")} done\n`);
  return 0;
}

export function runChecklist(args: string[]): number {
  if (args.length === 0) return listItems("text");
  if (args.length === 1 && args[0] === "--json") return listItems("json");
  if (args.length === 1 && args[0] === "--count") return listItems("count");
  if (args.length === 1 && args[0] === "--open") return listItems("open");
  if (args.length === 2 && args[0] === "done" && args[1] === "--all") return doneAll();
  if (args[0] === "done") return setDone(args[1], true);
  if (args[0] === "undone") return setDone(args[1], false);
  if (args[0] === "remove") return removeItem(args[1]);
  if (args[0] === "clear") return clearDone();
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
