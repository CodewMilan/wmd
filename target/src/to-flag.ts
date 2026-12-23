import { readFlagValue } from "./flag-value.ts";

/** Read an optional `--to <name>` pair from args. Returns the lower-cased name (if given), or null on error. */
export function readToFlag(args: string[]): { to: string | undefined } | null {
  const value = readFlagValue(args, "--to", "to");
  return value === null ? null : { to: value?.toLowerCase() };
}
