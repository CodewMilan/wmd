import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-201 average --last", () => {
  const home = script(`
    01:00 start
    05:00 end
    06:00 start
    06:30 end
    07:00 start
    07:05 note x
    08:00 end
  `);

  it("averages only the last N ended shifts", () => {
    expect(run(home, "09:00", "average", "--last", "2")).toEqual([
      0,
      "ended shifts: 2\naverage duration: 0h 45m\naverage notes: 0.5\n",
      "",
    ]);
  });

  it("rejects a bad N", () => {
    expect(run(home, "09:00", "average", "--last", "0")).toEqual([2, "", "last must be a positive integer\n"]);
  });
});
