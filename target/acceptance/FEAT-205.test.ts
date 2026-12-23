import { expect, test } from "vitest";
import { freshHome, run } from "./helpers.ts";

test("FEAT-205 help lists the sixth-wave commands", () => {
  const help = run(freshHome(), "11:00", "help")[1];
  const listed = new Set(help.split("\n").map((line) => /^\s*nightkit (\S+)/.exec(line)?.[1]));
  expect(["count", "first", "last", "longest", "quiet", "hours"].filter((c) => !listed.has(c))).toEqual([]);
});
