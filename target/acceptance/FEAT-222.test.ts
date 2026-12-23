import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-222 search --first prints only the earliest match", () => {
  const home = script(`
    06:00 start
    06:10 note "redis slow"
    06:20 note "redis timeout"
  `);
  expect(run(home, "07:00", "search", "redis", "--first")).toEqual([0, "shift-20261223-0600  06:10  redis slow\n", ""]);
  expect(run(freshHome(), "07:00", "search", "redis", "--first")).toEqual([0, "no matches\n", ""]);
});
