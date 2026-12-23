import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-046 nightkit archived", () => {
  it("says when the archive is empty", () => {
    expect(run(freshHome(), "17:00", "archived")).toEqual([0, "no archived shifts\n", ""]);
  });

  it("lists archived shifts oldest first with note counts", () => {
    const home = script(`
      10:00 start
      10:10 note a
      10:20 note b
      11:00 end
      12:00 start
      12:10 note c
      13:00 end
      14:00 archive shift-20261223-1200
      14:00 archive shift-20261223-1000
    `);
    expect(run(home, "15:00", "archived")[1]).toBe("shift-20261223-1000  2 notes\nshift-20261223-1200  1 note\n");
  });
});
