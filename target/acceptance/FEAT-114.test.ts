import { describe, expect, it } from "vitest";
import { at, readShiftFile, run, seed } from "./helpers.ts";

describe("FEAT-114 note --pin", () => {
  it("pins the note as it is written", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:10", "note", "--pin", "cert", "expires", "friday")).toEqual([0, "noted (1)\n", ""]);
    expect(run(home, "17:20", "note", "plain")).toEqual([0, "noted (2)\n", ""]);
    const notes = (readShiftFile(home, "shift-20261223-1700") as { notes: unknown[] }).notes;
    expect(notes).toEqual([
      { at: at("17:10"), text: "cert expires friday", tags: [], pinned: true },
      { at: at("17:20"), text: "plain", tags: [] },
    ]);
  });
});
