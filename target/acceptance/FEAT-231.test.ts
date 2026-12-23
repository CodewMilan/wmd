import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-231 links --first prints only the earliest link", () => {
  const home = script(`
    16:00 start
    16:05 note --link https://one.example first
    16:10 note --link https://two.example second
  `);
  expect(run(home, "17:00", "links", "--first")).toEqual([
    0,
    "shift-20261223-1600  16:05  https://one.example  first\n",
    "",
  ]);
  expect(run(freshHome(), "17:00", "links", "--first")).toEqual([0, "no links\n", ""]);
});
