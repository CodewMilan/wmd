import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-033 status shows the owner", () => {
  it("appends the stored owner, even if the name changes later", () => {
    const home = freshHome();
    nk(home, at("17:00"), "config", "set", "name", "Milan");
    nk(home, at("17:00"), "start");
    nk(home, at("17:00"), "config", "set", "name", "Someone");
    expect(nk(home, at("18:00"), "status").out).toBe("shift shift-20261223-1700 · open · 0 notes · 1h 00m · by Milan\n");
  });

  it("is unchanged for a shift without an owner", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    expect(nk(home, at("18:00"), "status").out).toBe("shift shift-20261223-1700 · open · 0 notes · 1h 00m\n");
  });
});
