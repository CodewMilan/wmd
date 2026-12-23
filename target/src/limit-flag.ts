import { readPositiveIntFlag } from "./positive-int.ts";

/**
 * Read a `--limit N` pair from args. Returns `undefined` when the flag is absent, the number when valid,
 * or null after reporting "limit must be a positive integer" on stderr.
 */
export function readLimitFlag(args: string[]): number | undefined | null {
  return readPositiveIntFlag(args, "--limit", "limit");
}
