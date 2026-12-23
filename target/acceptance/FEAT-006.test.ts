import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-006 nightkit start", () => {
  it("opens a shift named after the start time", () => {
    const home = freshHome();
    const result = nk(home, at("17:00"), "start");
    expect(result.code).toBe(0);
    expect(result.out).toBe("started shift-20261223-1700\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toEqual({
      id: "shift-20261223-1700",
      startedAt: at("17:00"),
      endedAt: null,
      notes: [],
    });
  });

  it("refuses to open a second shift", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("17:30"), "start");
    expect(result.code).toBe(1);
    expect(result.err).toBe("shift already open: shift-20261223-1700\n");
    expect(readShiftFile(home, "shift-20261223-1730")).toBeNull();
  });

  it("still greets when no command is given", () => {
    expect(nk(freshHome(), at("17:00")).out).toBe("hello night\n");
  });
});
