import { expect, test } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

test("FEAT-219 pin --last pins the open shift's last note", () => {
  const home = script(`
    22:00 start
    22:05 note one
    22:10 note two
  `);
  expect(run(home, "22:20", "pin", "--last")).toEqual([0, "pinned (2)\n", ""]);
  expect(readShiftFile(home, "shift-20261223-2200")).toMatchObject({ notes: [{ text: "one" }, { text: "two", pinned: true }] });
  expect(run(script("22:00 start"), "22:20", "pin", "--last")).toEqual([1, "", "no notes to pin\n"]);
});
