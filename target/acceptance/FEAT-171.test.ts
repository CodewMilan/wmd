import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-171 nightkit last prints the latest shift's last note", () => {
  const home = script(`
    2026-12-22T20:00:00.000Z start
    2026-12-22T20:10:00.000Z note yesterday
    2026-12-22T21:00:00.000Z end
    13:00 start
    13:15 note "first today"
    13:45 note "last today"
  `);
  expect(run(home, "14:00", "last")).toEqual([0, "13:45  last today\n", ""]);
  expect(run(freshHome(), "14:00", "last")[2]).toBe("no shifts yet\n");
});
