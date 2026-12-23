import { clock } from "./format.ts";
import { nowIso, openShift } from "./store.ts";

export function runNow(args: string[] = []): number {
  const iso = nowIso();
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify({ iso, open: openShift()?.id ?? null })}\n`);
    return 0;
  }
  if (args.includes("--date")) {
    process.stdout.write(`${iso.slice(0, 10)}\n`);
    return 0;
  }
  if (args.includes("--time")) {
    process.stdout.write(`${clock(iso)}\n`);
    return 0;
  }
  process.stdout.write(`${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC\n`);
  return 0;
}
