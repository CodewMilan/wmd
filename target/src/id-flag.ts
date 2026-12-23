import { listShifts, type Shift } from "./store.ts";

/**
 * Read an optional `--id <value>` pair (or the same pair under another flag name, e.g. `--shift`)
 * from args. Returns the trimmed id (if given), or null after reporting "id value required" on stderr.
 */
export function readIdFlag(args: string[], flag = "--id"): { id: string | undefined } | null {
  const index = args.indexOf(flag);
  if (index === -1) return { id: undefined };
  const value = args[index + 1];
  if (value === undefined || value.trim() === "" || value.startsWith("--")) {
    process.stderr.write("id value required\n");
    return null;
  }
  return { id: value.trim() };
}

/**
 * Resolve an optional `--shift <id>` pair to the shifts to scan: all shifts when absent, otherwise just
 * that one. Returns the exit code (2 missing value, 1 unknown shift) after reporting on stderr on failure.
 */
export function selectShifts(args: string[]): { shifts: Shift[] } | { code: number } {
  const parsed = readIdFlag(args, "--shift");
  if (parsed === null) return { code: 2 };
  const shifts = listShifts();
  if (parsed.id === undefined) return { shifts };
  const match = shifts.filter((s) => s.id === parsed.id);
  if (match.length === 0) {
    process.stderr.write(`unknown shift: ${parsed.id}\n`);
    return { code: 1 };
  }
  return { shifts: match };
}
