import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-107 status --short", () => {
  it("prints just the state and elapsed time", () => {
    expect(run(seed([["17:00", "start"], ["17:10", "note", "x"]]), "19:05", "status", "--short")).toEqual([
      0,
      "open 2h 05m\n",
      "",
    ]);
  });

  it("prints closed when nothing is open", () => {
    expect(run(freshHome(), "17:00", "status", "--short")).toEqual([0, "closed\n", ""]);
  });
});
