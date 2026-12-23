import { runEnd } from "./end.ts";

export function runHandoff(args: string[]): number {
  const noteIndex = args.indexOf("--note");
  const nameWords = noteIndex === -1 ? args : args.slice(0, noteIndex);
  const name = nameWords.join(" ").trim();
  if (name === "") {
    process.stderr.write("handoff name required\n");
    return 2;
  }
  return runEnd(noteIndex === -1 ? [] : args.slice(noteIndex), name);
}
