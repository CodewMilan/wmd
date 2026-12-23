export function isValidTag(tag: string): boolean {
  return /^[a-z0-9-]+$/.test(tag);
}

/**
 * Read an optional `--tag <value>` pair from args. Returns the normalized tag (if given)
 * and the remaining args, or null after reporting "tag value required" on stderr.
 */
export function readTagFlag(args: string[]): { tag: string | undefined; rest: string[] } | null {
  const index = args.indexOf("--tag");
  if (index === -1) return { tag: undefined, rest: args };
  const value = args[index + 1];
  if (value === undefined || value.trim() === "") {
    process.stderr.write("tag value required\n");
    return null;
  }
  return { tag: value.trim().toLowerCase(), rest: args.filter((_, i) => i !== index && i !== index + 1) };
}
