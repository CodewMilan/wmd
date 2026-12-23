import { describe, expect, it } from "vitest";
import { at, freshHome, readShiftFile, run, seed } from "./helpers.ts";

describe("FEAT-076 end --note", () => {
  it("adds a closing note at the end time, then ends the shift", () => {
    const home = seed([["17:00", "start"], ["17:10", "note", "deployed api"]]);
    expect(run(home, "18:00", "end", "--note", "all", "quiet")).toEqual([
      0,
      "ended shift-20261223-1700 · 2 notes · 1h 00m\n",
      "",
    ]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      endedAt: at("18:00"),
      notes: [{ text: "deployed api" }, { at: at("18:00"), text: "all quiet", tags: [] }],
    });
  });

  it("needs note text and leaves the shift open without it", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "18:00", "end", "--note")).toEqual([2, "", "note text required\n"]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ endedAt: null, notes: [] });
  });

  it("needs an open shift", () => {
    expect(run(freshHome(), "18:00", "end", "--note", "x")).toEqual([1, "", "no open shift\n"]);
  });
});
