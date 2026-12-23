import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-207 handoffs --count counts handed-off shifts", () => {
  const home = script(`
    02:00 start
    02:30 handoff Ivy
    03:00 start
    03:30 end
  `);
  expect(run(home, "04:00", "handoffs", "--count")).toEqual([0, "1 handoff\n", ""]);
  expect(run(freshHome(), "04:00", "handoffs", "--count")).toEqual([0, "0 handoffs\n", ""]);
});
