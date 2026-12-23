import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-034 nightkit dump", () => {
  it("prints an empty array with no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "dump");
    expect(result.code).toBe(0);
    expect(result.out).toBe("[]\n");
  });

  it("prints every shift as pretty JSON, oldest first", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "late");
    nk(home, at("17:30"), "end");
    nk(home, at("12:00"), "start");
    const expected = [readShiftFile(home, "shift-20261223-1200"), readShiftFile(home, "shift-20261223-1700")];
    expect(nk(home, at("18:00"), "dump").out).toBe(`${JSON.stringify(expected, null, 2)}\n`);
  });
});
