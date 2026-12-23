/**
 * Read an optional `--id <value>` pair from args. Returns the trimmed id (if given),
 * or null after reporting "id value required" on stderr.
 */
export function readIdFlag(args: string[]): { id: string | undefined } | null {
  const index = args.indexOf("--id");
  if (index === -1) return { id: undefined };
  const value = args[index + 1];
  if (value === undefined || value.trim() === "" || value.startsWith("--")) {
    process.stderr.write("id value required\n");
    return null;
  }
  return { id: value.trim() };
}
