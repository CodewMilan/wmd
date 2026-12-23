import { readFileSync } from "node:fs";

export function runVersion(args: string[] = []): number {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    version: string;
  };
  process.stdout.write(
    args.includes("--json")
      ? `${JSON.stringify({ name: "nightkit", version: pkg.version })}\n`
      : args.includes("--short")
        ? `${pkg.version}\n`
        : `nightkit ${pkg.version}\n`,
  );
  return 0;
}
