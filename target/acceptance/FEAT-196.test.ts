import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-196 whoami --team prints only the team", () => {
  expect(run(script("08:00 config set team payments"), "09:00", "whoami", "--team")).toEqual([0, "payments\n", ""]);
  expect(run(freshHome(), "09:00", "whoami", "--team")).toEqual([1, "", "team is not set\n"]);
});
