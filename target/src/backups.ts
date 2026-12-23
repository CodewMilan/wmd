import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { plural } from "./format.ts";
import { homeDir } from "./store.ts";

function shiftCount(path: string): number {
  try {
    const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

export function runBackups(_args: string[] = []): number {
  const dir = join(homeDir(), "backups");
  const names = existsSync(dir) ? readdirSync(dir).sort() : [];
  const lines = names.map((name) => `${name}  ${plural(shiftCount(join(dir, name)), "shift")}\n`);
  process.stdout.write(lines.length === 0 ? "no backups\n" : lines.join(""));
  return 0;
}
