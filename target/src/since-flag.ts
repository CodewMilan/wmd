/**
 * Read an optional `<flag> <ISO timestamp>` pair from args. Returns the parsed time in
 * milliseconds (if given), or null after reporting "invalid <flag> value" on stderr.
 */
function readTimeFlag(args: string[], flag: string): { time: number | undefined } | null {
  const index = args.indexOf(flag);
  if (index === -1) return { time: undefined };
  const time = Date.parse(args[index + 1] ?? "");
  if (Number.isNaN(time)) {
    process.stderr.write(`invalid ${flag} value\n`);
    return null;
  }
  return { time };
}

/** Read an optional `--since <ISO timestamp>` pair; see `readTimeFlag`. */
export function readSinceFlag(args: string[]): { since: number | undefined } | null {
  const parsed = readTimeFlag(args, "--since");
  return parsed === null ? null : { since: parsed.time };
}

/** Read an optional `--until <ISO timestamp>` pair; see `readTimeFlag`. */
export function readUntilFlag(args: string[]): { until: number | undefined } | null {
  const parsed = readTimeFlag(args, "--until");
  return parsed === null ? null : { until: parsed.time };
}
