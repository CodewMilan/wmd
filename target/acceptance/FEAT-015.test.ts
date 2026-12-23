import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-015 nightkit list", () => {
  it("says when there are no shifts", () => {
    expect(run(freshHome(), "17:00", "list")).toEqual([0, "no shifts yet\n", ""]);
  });

  it("lists shifts oldest first with note counts and state", () => {
    const home = script(`
      13:00 start
      13:30 note one
      13:40 note two
      14:00 end
      17:00 start
      17:10 note three
    `);
    expect(run(home, "18:00", "list")[1]).toBe("shift-20261223-1300  2 notes  ended\nshift-20261223-1700  1 note  open\n");
  });
});
