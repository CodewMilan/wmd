import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-187 handoffs --last prints only the newest handoff", () => {
  const home = script(`
    00:00 start
    01:00 handoff Ada
    02:00 start
    03:00 handoff "Bo Li"
  `);
  expect(run(home, "04:00", "handoffs", "--last")).toEqual([0, "shift-20261223-0200  -> Bo Li\n", ""]);
  expect(run(freshHome(), "04:00", "handoffs", "--last")).toEqual([0, "no handoffs yet\n", ""]);
});
