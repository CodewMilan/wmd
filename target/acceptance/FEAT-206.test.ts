import { expect, test } from "vitest";
import { freshHome, run } from "./helpers.ts";

test("FEAT-206 version --short prints only the version number", () => {
  const full = run(freshHome(), "10:00", "version")[1];
  expect(run(freshHome(), "10:00", "version", "--short")).toEqual([0, `${full.replace("nightkit ", "")}`, ""]);
  expect(full).toMatch(/^nightkit \d+\.\d+\.\d+\n$/);
});
