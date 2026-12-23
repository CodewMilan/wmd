import { nowIso, openShift } from "./store.ts";

export function runNow(args: string[] = []): number {
  const iso = nowIso();
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify({ iso, open: openShift()?.id ?? null })}\n`);
    return 0;
  }
  process.stdout.write(`${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC\n`);
  return 0;
}
