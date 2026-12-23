import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-170 nightkit first", () => {
  it("prints the latest shift's first note", () => {
    const home = script(`
      08:00 start
      08:05 note opening
      08:30 note later
    `);
    expect(run(home, "09:00", "first")).toEqual([0, "08:05  opening\n", ""]);
  });

  it("handles empty shifts and no shifts", () => {
    expect(run(script("08:00 start"), "09:00", "first")).toEqual([0, "no notes\n", ""]);
    expect(run(freshHome(), "09:00", "first")).toEqual([1, "", "no shifts yet\n"]);
  });
});
