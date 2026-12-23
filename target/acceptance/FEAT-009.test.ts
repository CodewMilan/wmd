import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-009 nightkit end", () => {
  it("needs an open shift", () => {
    const result = nk(freshHome(), at("17:00"), "end");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no open shift\n");
  });

  it("closes the shift and summarizes it", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "deployed api");
    nk(home, at("18:45"), "note", "rolled back db");
    const result = nk(home, at("23:30"), "end");
    expect(result.code).toBe(0);
    expect(result.out).toBe("ended shift-20261223-1700 · 2 notes · 6h 30m\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ endedAt: at("23:30") });
    expect(nk(home, at("23:31"), "status").out).toBe("no open shift\n");
  });

  it("allows a new shift after the old one ends", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("18:00"), "end");
    expect(nk(home, at("19:00"), "start").out).toBe("started shift-20261223-1900\n");
  });
});
