import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-051 nightkit reopen", () => {
  it("fails when there are no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "reopen");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no shifts yet\n");
  });

  it("reopens the latest ended shift", () => {
    const home = freshHome();
    nk(home, at("13:00"), "start");
    nk(home, at("14:00"), "end");
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "kept");
    nk(home, at("18:00"), "end");
    const result = nk(home, at("18:05"), "reopen");
    expect(result.code).toBe(0);
    expect(result.out).toBe("reopened shift-20261223-1700\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ endedAt: null, notes: [{ text: "kept" }] });
    expect(readShiftFile(home, "shift-20261223-1300")).toMatchObject({ endedAt: at("14:00") });
  });

  it("refuses while a shift is open", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("18:00"), "reopen");
    expect(result.code).toBe(1);
    expect(result.err).toBe("shift already open: shift-20261223-1700\n");
  });
});
