import { expect, test } from "vitest";
import { freshHome, readShiftFile, run, script } from "./helpers.ts";

test("FEAT-195 end --dry-run previews the end line without ending", () => {
  const home = script(`
    20:00 start
    20:15 note "log rotated"
  `);
  expect(run(home, "21:00", "end", "--dry-run")).toEqual([0, "would end shift-20261223-2000 · 1 note · 1h 00m\n", ""]);
  expect(readShiftFile(home, "shift-20261223-2000")).toMatchObject({ endedAt: null });
  expect(run(freshHome(), "21:00", "end", "--dry-run")).toEqual([1, "", "no open shift\n"]);
});
