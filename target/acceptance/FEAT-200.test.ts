import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-200 stats --since", () => {
  const home = script(`
    01:00 start
    01:10 note old
    04:00 end
    05:00 start
    05:10 note new
    05:30 end
  `);

  it("only counts shifts started at or after the timestamp", () => {
    expect(run(home, "06:00", "stats", "--since", "2026-12-23T05:00:00.000Z")).toEqual([
      0,
      "shifts: 1\nnotes: 1\nopen: 0\nlongest: shift-20261223-0500 (0h 30m)\n",
      "",
    ]);
  });

  it("rejects a bad timestamp", () => {
    expect(run(home, "06:00", "stats", "--since", "nope")).toEqual([2, "", "invalid --since value\n"]);
  });
});
