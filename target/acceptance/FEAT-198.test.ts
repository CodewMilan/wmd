import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-198 links --count counts linked notes", () => {
  const home = script(`
    18:00 start
    18:01 note --link https://a.example one
    18:02 note two
    18:03 note --link http://b.example three
  `);
  expect(run(home, "19:00", "links", "--count")).toEqual([0, "2 links\n", ""]);
  expect(run(freshHome(), "19:00", "links", "--count")).toEqual([0, "0 links\n", ""]);
});
