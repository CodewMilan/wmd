import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-208 mentions --count counts distinct names", () => {
  const home = script(`
    06:00 start
    06:05 note "@max @Neo"
    06:10 note "@max again"
  `);
  expect(run(home, "07:00", "mentions", "--count")).toEqual([0, "2 names\n", ""]);
  expect(run(freshHome(), "07:00", "mentions", "--count")).toEqual([0, "0 names\n", ""]);
});
