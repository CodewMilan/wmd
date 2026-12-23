/**
 * Read an optional `--owner <name>` pair from args. Returns the lower-cased name (if given),
 * or null after reporting "owner value required" on stderr.
 */
export function readOwnerFlag(args: string[]): { owner: string | undefined } | null {
  const index = args.indexOf("--owner");
  if (index === -1) return { owner: undefined };
  const value = args[index + 1]?.trim();
  if (!value || value.startsWith("--")) {
    process.stderr.write("owner value required\n");
    return null;
  }
  return { owner: value.toLowerCase() };
}
