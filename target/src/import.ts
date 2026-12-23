import { readFileSync } from "node:fs";
import { loadShift, saveShift } from "./store.ts";
import type { Shift } from "./store.ts";

const ID_PATTERN = /^shift-\d{8}-\d{4}$/;

function isShift(item: unknown): item is Shift {
  if (typeof item !== "object" || item === null || Array.isArray(item)) return false;
  const shift = item as Record<string, unknown>;
  return (
    typeof shift.id === "string" &&
    ID_PATTERN.test(shift.id) &&
    typeof shift.startedAt === "string" &&
    (typeof shift.endedAt === "string" || shift.endedAt === null) &&
    Array.isArray(shift.notes)
  );
}

function readShifts(file: string): Shift[] | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    return null;
  }
  if (!Array.isArray(parsed) || !parsed.every(isShift)) return null;
  return parsed;
}

export function runImport(args: string[] = []): number {
  const file = args[0];
  if (file === undefined || file === "") {
    process.stderr.write("import file required\n");
    return 2;
  }
  const shifts = readShifts(file);
  if (shifts === null) {
    process.stderr.write("invalid import file\n");
    return 2;
  }
  let imported = 0;
  let skipped = 0;
  for (const shift of shifts) {
    if (loadShift(shift.id) !== null) {
      skipped += 1;
      continue;
    }
    saveShift(shift);
    imported += 1;
  }
  process.stdout.write(`imported ${imported}, skipped ${skipped}\n`);
  return 0;
}
