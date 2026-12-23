import { runRollup } from "./rollup.ts";

export function runDaily(args: string[] = []): number {
  return runRollup(
    (startedAt) => new Date(startedAt).toISOString().slice(0, 10),
    args.includes("--json"),
  );
}
