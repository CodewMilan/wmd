import { describe, expect, it } from "vitest";
import { at, freshHome, run, script } from "./helpers.ts";

describe("FEAT-161 gaps --json", () => {
  it("prints the longest quiet stretch as JSON", () => {
    const home = script(`
      06:00 start
      06:05 note early
      06:50 note late
    `);
    expect(JSON.parse(run(home, "07:00", "gaps", "--json")[1])).toEqual({
      minutes: 45,
      from: at("06:05"),
      to: at("06:50"),
    });
  });

  it("keeps the no-shifts error", () => {
    expect(run(freshHome(), "07:00", "gaps", "--json")).toEqual([1, "", "no shifts yet\n"]);
  });
});
