import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-130 stats --by-owner", () => {
  it("groups shift counts and time by owner", () => {
    const home = script(`
      01:00 start
      02:00 end
      02:30 config set name Zoe
      03:00 start
      04:30 end
      05:00 start
      05:45 end
      05:50 config set name Abe
      06:00 start
      07:00 end
    `);
    expect(run(home, "08:00", "stats", "--by-owner")).toEqual([
      0,
      "Zoe  2 shifts  2h 15m\nAbe  1 shift  1h 00m\n(none)  1 shift  1h 00m\n",
      "",
    ]);
  });

  it("says when there are no shifts", () => {
    expect(run(freshHome(), "08:00", "stats", "--by-owner")).toEqual([0, "no shifts yet\n", ""]);
  });
});
