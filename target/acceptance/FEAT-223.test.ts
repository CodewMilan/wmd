import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-223 timeline --last shows only the last N timeline lines", () => {
  const home = script(`
    08:00 start
    08:10 note one
    08:30 note two
    08:35 note three
  `);
  expect(run(home, "09:00", "timeline", "--last", "2")).toEqual([
    0,
    "08:30  +0h 20m  two\n08:35  +0h 05m  three\n",
    "",
  ]);
  expect(run(home, "09:00", "timeline", "--last", "0")).toEqual([2, "", "last must be a positive integer\n"]);
});
