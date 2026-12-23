import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-220 count --json prints the note count as JSON", () => {
  const home = script(`
    15:00 start
    15:10 note a
    15:20 note b
  `);
  expect(run(home, "16:00", "count", "--json")).toEqual([0, '{"notes":2}\n', ""]);
  expect(run(freshHome(), "16:00", "count", "--all", "--json")).toEqual([0, '{"notes":0}\n', ""]);
});
