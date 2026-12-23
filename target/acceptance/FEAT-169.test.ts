import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-169 nightkit count", () => {
  const home = script(`
    01:00 start
    01:10 note one
    02:00 end
    03:00 start
    03:10 note two
    03:20 note three
  `);

  it("counts notes in the open shift, or everywhere with --all", () => {
    expect(run(home, "04:00", "count")).toEqual([0, "2 notes\n", ""]);
    expect(run(home, "04:00", "count", "--all")).toEqual([0, "3 notes\n", ""]);
  });

  it("needs an open shift without --all", () => {
    expect(run(freshHome(), "04:00", "count")).toEqual([1, "", "no open shift\n"]);
    expect(run(freshHome(), "04:00", "count", "--all")).toEqual([0, "0 notes\n", ""]);
  });
});
