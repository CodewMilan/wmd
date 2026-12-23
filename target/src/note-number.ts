import { openShift } from "./store.ts";
import type { Shift } from "./store.ts";

export type NoteTarget = { shift: Shift; n: number } | { code: number };

/** Resolve the open shift and a 1-based item number argument, reporting errors on stderr. */
export function resolveNumbered(
  arg: string | undefined,
  noun: string,
  count: (shift: Shift) => number,
): NoteTarget {
  const shift = openShift();
  if (!shift) {
    process.stderr.write("no open shift\n");
    return { code: 1 };
  }
  if (arg === undefined) {
    process.stderr.write(`${noun} number required\n`);
    return { code: 2 };
  }
  const n = /^\d+$/.test(arg) ? Number(arg) : NaN;
  if (!Number.isSafeInteger(n) || n < 1 || n > count(shift)) {
    process.stderr.write(`no ${noun} ${arg}\n`);
    return { code: 2 };
  }
  return { shift, n };
}

/** Resolve the open shift and a 1-based note number argument, reporting errors on stderr. */
export function resolveNote(arg: string | undefined): NoteTarget {
  return resolveNumbered(arg, "note", (shift) => shift.notes.length);
}
