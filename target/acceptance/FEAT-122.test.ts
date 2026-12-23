import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-122 list --count", () => {
  const home = script(`
    05:00 start
    05:30 end
    06:00 start
    06:30 end
    07:00 start
  `);

  it("prints how many shifts there are, after other filters", () => {
    expect(run(home, "08:00", "list", "--count")).toEqual([0, "3 shifts\n", ""]);
    expect(run(home, "08:00", "list", "--open", "--count")).toEqual([0, "1 shift\n", ""]);
    expect(run(home, "08:00", "list", "--ended", "--count")).toEqual([0, "2 shifts\n", ""]);
  });

  it("counts zero", () => {
    expect(run(freshHome(), "08:00", "list", "--count")).toEqual([0, "0 shifts\n", ""]);
  });
});
