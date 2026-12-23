import { readFileSync } from "node:fs";

export function runVersion(_args: string[] = []): number {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    version: string;
  };
  process.stdout.write(`nightkit ${pkg.version}\n`);
  return 0;
}
