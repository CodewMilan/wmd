import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-180 search --count prints only the number of matches", () => {
  const home = script(`
    05:00 start
    05:01 note "cpu hot"
    05:02 note "CPU cooler"
    05:03 note "disk fine"
  `);
  expect(run(home, "06:00", "search", "cpu", "--count")).toEqual([0, "matches: 2\n", ""]);
  expect(run(home, "06:00", "search", "gpu", "--count")).toEqual([0, "matches: 0\n", ""]);
});
