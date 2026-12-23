import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { homeDir } from "./store.ts";

const KEYS = ["name", "team"];
const SUBS = ["get", "set", "unset"];
const USAGE = "usage: nightkit config get|set <key> [value]\n";

function configPath(): string {
  return join(homeDir(), "config.json");
}

export function loadConfig(): Record<string, string> {
  const path = configPath();
  if (!existsSync(path)) return {};
  return JSON.parse(readFileSync(path, "utf8")) as Record<string, string>;
}

function saveConfig(config: Record<string, string>): void {
  mkdirSync(homeDir(), { recursive: true });
  writeFileSync(configPath(), `${JSON.stringify(config, null, 2)}\n`);
}

function fail(message: string, code: number): number {
  process.stderr.write(message);
  return code;
}

function listConfig(json: boolean): number {
  const config = loadConfig();
  const setKeys = KEYS.filter((key) => Object.hasOwn(config, key));
  if (json) {
    const set = Object.fromEntries(setKeys.map((key) => [key, config[key]]));
    process.stdout.write(`${JSON.stringify(set)}\n`);
    return 0;
  }
  const lines = setKeys.map((key) => `${key} = ${config[key]}\n`);
  process.stdout.write(lines.length > 0 ? lines.join("") : "no config set\n");
  return 0;
}

export function runConfig(args: string[]): number {
  const [sub, key, ...rest] = args;
  if (sub === "list") return listConfig(args.includes("--json"));
  if (!SUBS.includes(sub) || key === undefined) return fail(USAGE, 2);
  if (sub === "set" && rest.length === 0) return fail(USAGE, 2);
  if (!KEYS.includes(key)) return fail(`unknown config key: ${key}\n`, 2);

  const config = loadConfig();
  if (sub === "get") {
    if (!Object.hasOwn(config, key)) return fail(`${key} is not set\n`, 1);
    process.stdout.write(`${config[key]}\n`);
    return 0;
  }

  if (sub === "unset") {
    if (!Object.hasOwn(config, key)) return fail(`${key} is not set\n`, 1);
    delete config[key];
    saveConfig(config);
    process.stdout.write(`unset ${key}\n`);
    return 0;
  }

  const value = rest.join(" ");
  config[key] = value;
  saveConfig(config);
  process.stdout.write(`${key} = ${value}\n`);
  return 0;
}
