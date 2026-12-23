import { readFlagValue } from "./flag-value.ts";

/**
 * Read an optional `--owner <name>` pair from args. Returns the lower-cased name (if given),
 * or null after reporting "owner value required" on stderr.
 */
export function readOwnerFlag(args: string[]): { owner: string | undefined } | null {
  const value = readFlagValue(args, "--owner", "owner");
  return value === null ? null : { owner: value?.toLowerCase() };
}
