/**
 * Read an optional `--since <ISO timestamp>` pair from args. Returns the parsed time in
 * milliseconds (if given), or null after reporting "invalid --since value" on stderr.
 */
export function readSinceFlag(args: string[]): { since: number | undefined } | null {
  const index = args.indexOf("--since");
  if (index === -1) return { since: undefined };
  const since = Date.parse(args[index + 1] ?? "");
  if (Number.isNaN(since)) {
    process.stderr.write("invalid --since value\n");
    return null;
  }
  return { since };
}
