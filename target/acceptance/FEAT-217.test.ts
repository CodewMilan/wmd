import { expect, test } from "vitest";
import { freshHome, run } from "./helpers.ts";

test("FEAT-217 now --date and now --time print one part of the UTC time", () => {
  expect(run(freshHome(), "07:42", "now", "--date")).toEqual([0, "2026-12-23\n", ""]);
  expect(run(freshHome(), "07:42", "now", "--time")).toEqual([0, "07:42\n", ""]);
});
