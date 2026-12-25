import { expect, test } from "vitest";
import { freshHome, run } from "./helpers.ts";

test("FEAT-234 nightkit echo prints its words", () => {
  expect(run(freshHome(), "10:00", "echo", "night", "shift")).toEqual([0, "night shift\n", ""]);
  expect(run(freshHome(), "10:00", "echo")).toEqual([2, "", "echo text required\n"]);
});
