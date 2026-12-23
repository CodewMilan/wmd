import { readPositiveIntFlag } from "./positive-int.ts";
import { runRollup } from "./rollup.ts";

export function runDaily(args: string[] = []): number {
  const last = readPositiveIntFlag(args, "--last", "last");
  if (last === null) return 2;
  return runRollup(
    (startedAt) => new Date(startedAt).toISOString().slice(0, 10),
    args.includes("--json"),
    "day",
    last,
  );
}
