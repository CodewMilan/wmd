import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-172 nightkit longest", () => {
  it("prints the longest note across shifts, earliest on a tie", () => {
    const home = script(`
      17:00 start
      17:05 note short
      17:10 note "twelve chars"
      17:20 note "twelve char!"
    `);
    expect(run(home, "18:00", "longest")).toEqual([0, "shift-20261223-1700  17:10  twelve chars (12 chars)\n", ""]);
  });

  it("says when there are no notes", () => {
    expect(run(freshHome(), "18:00", "longest")).toEqual([0, "no notes yet\n", ""]);
  });
});
