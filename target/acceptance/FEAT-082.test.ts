import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-082 nightkit idle", () => {
  it("needs an open shift", () => {
    expect(run(freshHome(), "17:00", "idle")).toEqual([1, "", "no open shift\n"]);
  });

  it("measures from the shift start when there are no notes", () => {
    expect(run(seed([["17:00", "start"]]), "18:00", "idle")).toEqual([0, "no notes yet, shift open 1h 00m\n", ""]);
  });

  it("measures from the latest note", () => {
    const home = seed([["17:00", "start"], ["17:15", "note", "x"], ["17:20", "note", "y"]]);
    expect(run(home, "18:05", "idle")).toEqual([0, "last note 0h 45m ago\n", ""]);
  });
});
