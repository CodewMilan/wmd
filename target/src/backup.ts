import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { dumpText } from "./dump.ts";
import { homeDir, nowIso } from "./store.ts";

export function runBackup(_args: string[] = []): number {
  const iso = nowIso();
  const stamp = `${iso.slice(0, 10).replaceAll("-", "")}-${iso.slice(11, 16).replace(":", "")}`;
  const dir = join(homeDir(), "backups");
  mkdirSync(dir, { recursive: true });
  const path = join(dir, `backup-${stamp}.json`);
  writeFileSync(path, dumpText());
  process.stdout.write(`backup written: ${path}\n`);
  return 0;
}
