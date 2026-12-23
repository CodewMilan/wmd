import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-008 nightkit status", () => {
  it("says when no shift is open", () => {
    const result = nk(freshHome(), at("17:00"), "status");
    expect(result.code).toBe(0);
    expect(result.out).toBe("no open shift\n");
  });

  it("shows the open shift, note count and elapsed time", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    expect(nk(home, at("17:00"), "status").out).toBe("shift shift-20261223-1700 · open · 0 notes · 0h 00m\n");
    nk(home, at("17:10"), "note", "deployed api");
    expect(nk(home, at("19:05"), "status").out).toBe("shift shift-20261223-1700 · open · 1 note · 2h 05m\n");
    nk(home, at("19:10"), "note", "paged");
    expect(nk(home, at("19:10"), "status").out).toBe("shift shift-20261223-1700 · open · 2 notes · 2h 10m\n");
  });
});
