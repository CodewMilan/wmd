import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

export type KnownExecutable = "git" | "tirion" | "npm" | "npx";

const NODE_BIN_DIR = dirname(process.execPath);

const ALLOWLIST: Record<KnownExecutable, string[]> = {
  git: ["/usr/bin/git", "/usr/local/bin/git", "/opt/homebrew/bin/git"],
  tirion: [
    join(homedir(), ".local/bin/tirion"),
    "/usr/local/bin/tirion",
    "/opt/homebrew/bin/tirion",
    "/usr/bin/tirion",
  ],
  npm: [join(NODE_BIN_DIR, "npm"), "/usr/local/bin/npm", "/usr/bin/npm", "/opt/homebrew/bin/npm"],
  npx: [join(NODE_BIN_DIR, "npx"), "/usr/local/bin/npx", "/usr/bin/npx", "/opt/homebrew/bin/npx"],
};

export function resolveExecutable(name: KnownExecutable): string {
  for (const candidate of ALLOWLIST[name]) {
    if (existsSync(candidate)) return candidate;
  }
  throw new Error(`${name} was not found in allowlisted install locations`);
}

export function tryResolveExecutable(name: KnownExecutable): string | null {
  try {
    return resolveExecutable(name);
  } catch {
    return null;
  }
}
