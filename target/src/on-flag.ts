/**
 * Read an optional `--on <YYYY-MM-DD>` pair from args. Returns the UTC date string (if given), or null
 * after reporting "invalid --on value" on stderr when the value is missing or not a real calendar date.
 */
export function readOnFlag(args: string[]): { on: string | undefined } | null {
  const index = args.indexOf("--on");
  if (index === -1) return { on: undefined };
  const value = args[index + 1] ?? "";
  const time = Date.parse(`${value}T00:00:00.000Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== value) {
    process.stderr.write("invalid --on value\n");
    return null;
  }
  return { on: value };
}
