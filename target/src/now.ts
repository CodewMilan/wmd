import { nowIso } from "./store.ts";

export function runNow(_args: string[] = []): number {
  const iso = nowIso();
  process.stdout.write(`${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC\n`);
  return 0;
}
