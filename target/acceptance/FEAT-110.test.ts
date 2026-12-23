import { describe, expect, it } from "vitest";
import { readShiftFile, run, seed } from "./helpers.ts";

describe("FEAT-110 note --sev", () => {
  it("stores a severity from 1 to 3 as a number", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:10", "note", "--sev", "1", "db", "down")).toEqual([0, "noted (1)\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ notes: [{ text: "db down", sev: 1 }] });
  });

  it("rejects anything else, including a missing value", () => {
    for (const value of [["0"], ["4"], ["high"], []]) {
      const home = seed([["17:00", "start"]]);
      expect(run(home, "17:10", "note", "x", "--sev", ...value)).toEqual([2, "", "sev must be 1, 2 or 3\n"]);
    }
  });
});
