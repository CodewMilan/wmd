import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-232 today --last prints only the latest note from today", () => {
  const home = script(`
    18:00 start
    18:05 note early
    18:50 note late
  `);
  expect(run(home, "19:00", "today", "--last")).toEqual([0, "18:50  late\n", ""]);
  expect(run(freshHome(), "19:00", "today", "--last")).toEqual([0, "no notes today\n", ""]);
});
