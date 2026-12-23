import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-175 list --today keeps shifts started on today's UTC date", () => {
  const home = script(`
    2026-12-20T02:00:00.000Z start
    2026-12-20T03:00:00.000Z end
    00:30 start
    00:45 note fresh
  `);
  expect(run(home, "06:00", "list", "--today")).toEqual([0, "shift-20261223-0030  1 note  open\n", ""]);
  expect(run(home, "2026-12-26T06:00:00.000Z", "list", "--today")).toEqual([0, "no shifts match\n", ""]);
});
