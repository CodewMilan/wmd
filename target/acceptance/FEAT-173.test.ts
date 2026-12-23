import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-173 quiet --min", () => {
  const home = script(`
    20:00 start
    20:05 note a
    20:50 note b
    21:00 note c
  `);

  it("lists stretches of at least N minutes in the latest shift", () => {
    expect(run(home, "22:00", "quiet", "--min", "40")).toEqual([0, "20:05-20:50  0h 45m\n21:00-22:00  1h 00m\n", ""]);
    expect(run(home, "22:00", "quiet", "--min", "90")).toEqual([0, "no quiet stretches\n", ""]);
  });

  it("needs a positive minute count", () => {
    expect(run(home, "22:00", "quiet", "--min", "0")).toEqual([2, "", "min must be a positive integer\n"]);
    expect(run(home, "22:00", "quiet")).toEqual([2, "", "min must be a positive integer\n"]);
  });
});
