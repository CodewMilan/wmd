import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-160 busiest --json", () => {
  it("prints the busiest UTC hour as JSON", () => {
    const home = script(`
      04:00 start
      04:10 note a
      04:20 note b
      05:00 note c
    `);
    expect(run(home, "06:00", "busiest", "--json")).toEqual([0, '{"hour":4,"notes":2}\n', ""]);
    expect(run(freshHome(), "06:00", "busiest", "--json")).toEqual([0, '{"hour":null,"notes":0}\n', ""]);
  });
});
