import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { homeDir } from "./store.ts";

const KEYS = ["name", "team"];
const USAGE = "usage: nightkit config get|set <key> [value]\n";

function configPath(): string {
  return join(homeDir(), "config.json");
}

export function loadConfig(): Record<string, string> {
  const path = configPath();
  if (!existsSync(path)) return {};
  return JSON.parse(readFileSync(path, "utf8")) as Record<string, string>;
}

function fail(message: string, code: number): number {
  process.stderr.write(message);
  return code;
}

export function runConfig(args: string[]): number {
  const [sub, key, ...rest] = args;
  if ((sub !== "get" && sub !== "set") || key === undefined) return fail(USAGE, 2);
  if (sub === "set" && rest.length === 0) return fail(USAGE, 2);
  if (!KEYS.includes(key)) return fail(`unknown config key: ${key}\n`, 2);

  if (sub === "get") {
    const config = loadConfig();
    if (!Object.hasOwn(config, key)) return fail(`${key} is not set\n`, 1);
    process.stdout.write(`${config[key]}\n`);
    return 0;
  }

  const value = rest.join(" ");
  const config = loadConfig();
  config[key] = value;
  mkdirSync(homeDir(), { recursive: true });
  writeFileSync(configPath(), `${JSON.stringify(config, null, 2)}\n`);
  process.stdout.write(`${key} = ${value}\n`);
  return 0;
}
