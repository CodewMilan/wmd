import { expect, test } from "vitest";
import { freshHome, readShiftFile, run } from "./helpers.ts";

test("FEAT-190 start --ago begins the shift N minutes before now", () => {
  const home = freshHome();
  expect(run(home, "10:00", "start", "--ago", "45")).toEqual([0, "started shift-20261223-0915\n", ""]);
  expect(readShiftFile(home, "shift-20261223-0915")).toMatchObject({ startedAt: "2026-12-23T09:15:00.000Z" });
  expect(run(freshHome(), "10:00", "start", "--ago", "-5")).toEqual([2, "", "ago must be a positive integer\n"]);
});
