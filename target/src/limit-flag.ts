import { parsePositiveInt } from "./positive-int.ts";

/**
 * Read a `--limit N` pair from args. Returns `undefined` when the flag is absent, the number when valid,
 * or null after reporting "limit must be a positive integer" on stderr.
 */
export function readLimitFlag(args: string[]): number | undefined | null {
  const index = args.indexOf("--limit");
  if (index === -1) return undefined;
  const limit = parsePositiveInt(args[index + 1]);
  if (limit === null) process.stderr.write("limit must be a positive integer\n");
  return limit;
}
