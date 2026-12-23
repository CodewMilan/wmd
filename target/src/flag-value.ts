/**
 * Read the value of a `--flag <value>` pair from args. Returns `undefined` when the flag is absent,
 * the trimmed value when present, or null after reporting "<name> value required" on stderr.
 */
export function readFlagValue(args: string[], flag: string, name: string): string | undefined | null {
  const index = args.indexOf(flag);
  if (index === -1) return undefined;
  const value = args[index + 1]?.trim();
  if (!value || value.startsWith("--")) {
    process.stderr.write(`${name} value required\n`);
    return null;
  }
  return value;
}
