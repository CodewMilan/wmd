import { describe, expect, it } from "vitest";
import { at, freshHome, readShiftFile, run, seed } from "./helpers.ts";

const withOneNote = () => seed([["17:00", "start"], ["17:10", "note", "deployed api"]]);

describe("FEAT-058 nightkit handoff", () => {
  it("ends the shift and records who took over", () => {
    const home = withOneNote();
    expect(run(home, "23:30", "handoff", "Sam", "Lee")).toEqual([
      0,
      "ended shift-20261223-1700 · 1 note · 6h 30m · handed to Sam Lee\n",
      "",
    ]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ endedAt: at("23:30"), handoffTo: "Sam Lee" });
    expect(run(home, "23:31", "status")).toEqual([0, "no open shift\n", ""]);
  });

  it("needs an open shift and a name", () => {
    expect(run(freshHome(), "17:00", "handoff", "Sam")).toEqual([1, "", "no open shift\n"]);
    expect(run(withOneNote(), "18:00", "handoff")).toEqual([2, "", "handoff name required\n"]);
  });
});
