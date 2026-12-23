import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-202 busiest --top", () => {
  const home = script(`
    09:00 start
    09:10 note a
    10:10 note b
    10:20 note c
    11:10 note d
  `);

  it("lists the top N hours by note count, earlier hour first on a tie", () => {
    expect(run(home, "12:00", "busiest", "--top", "2")).toEqual([0, "10:00  2\n09:00  1\n", ""]);
  });

  it("rejects a bad N", () => {
    expect(run(home, "12:00", "busiest", "--top", "x")).toEqual([2, "", "top must be a positive integer\n"]);
  });
});
