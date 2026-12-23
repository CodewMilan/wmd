import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-227 stats --open prints only the open count", () => {
  expect(run(script("03:00 start"), "04:00", "stats", "--open")).toEqual([0, "open: 1\n", ""]);
  expect(run(freshHome(), "04:00", "stats", "--open")).toEqual([0, "open: 0\n", ""]);
});
