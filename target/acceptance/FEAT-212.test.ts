import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-212 status --id prints only the open shift id", () => {
  expect(run(script("05:45 start"), "06:00", "status", "--id")).toEqual([0, "shift-20261223-0545\n", ""]);
  expect(run(freshHome(), "06:00", "status", "--id")).toEqual([1, "", "no open shift\n"]);
});
