import { runEnd } from "./end.ts";

export function runHandoff(args: string[]): number {
  const name = args.join(" ").trim();
  if (name === "") {
    process.stderr.write("handoff name required\n");
    return 2;
  }
  return runEnd([], name);
}
