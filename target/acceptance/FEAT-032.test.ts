import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-032 shift owner", () => {
  it("records the configured name as the shift owner", () => {
    const home = freshHome();
    nk(home, at("17:00"), "config", "set", "name", "Milan");
    nk(home, at("17:00"), "start");
    expect(readShiftFile(home, "shift-20261223-1700")).toEqual({
      id: "shift-20261223-1700",
      startedAt: at("17:00"),
      endedAt: null,
      notes: [],
      owner: "Milan",
    });
  });

  it("leaves owner out when no name is configured", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    expect(readShiftFile(home, "shift-20261223-1700")).toEqual({
      id: "shift-20261223-1700",
      startedAt: at("17:00"),
      endedAt: null,
      notes: [],
    });
  });
});
