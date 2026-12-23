import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-168 status --notes", () => {
  it("prints the status line followed by the open shift's notes", () => {
    const home = script(`
      10:00 start
      10:10 note alpha
      10:20 note beta
    `);
    expect(run(home, "10:30", "status", "--notes")).toEqual([
      0,
      "shift shift-20261223-1000 · open · 2 notes · 0h 30m\n10:10  alpha\n10:20  beta\n",
      "",
    ]);
  });

  it("is unchanged without an open shift", () => {
    expect(run(freshHome(), "10:30", "status", "--notes")).toEqual([0, "no open shift\n", ""]);
  });
});
