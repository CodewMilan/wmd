/** Parse a positive whole number argument; null when it is missing or invalid. */
export function parsePositiveInt(raw: string | undefined): number | null {
  if (raw === undefined || !/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  return Number.isSafeInteger(n) && n >= 1 ? n : null;
}

/**
 * Read a `<flag> N` pair from args. Returns `undefined` when the flag is absent, the number when valid,
 * or null after reporting "<name> must be a positive integer" on stderr.
 */
export function readPositiveIntFlag(args: string[], flag: string, name: string): number | undefined | null {
  const index = args.indexOf(flag);
  if (index === -1) return undefined;
  const value = parsePositiveInt(args[index + 1]);
  if (value === null) process.stderr.write(`${name} must be a positive integer\n`);
  return value;
}
