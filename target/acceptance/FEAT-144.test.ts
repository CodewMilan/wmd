import { describe, expect, it } from "vitest";
import { at, readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-144 handoff --note", () => {
  it("adds a parting note, then hands off", () => {
    const home = script("13:00 start");
    expect(run(home, "15:00", "handoff", "Rio", "Park", "--note", "pager", "is", "quiet")).toEqual([
      0,
      "ended shift-20261223-1300 · 1 note · 2h 00m · handed to Rio Park\n",
      "",
    ]);
    expect(readShiftFile(home, "shift-20261223-1300")).toMatchObject({
      handoffTo: "Rio Park",
      notes: [{ at: at("15:00"), text: "pager is quiet", tags: [] }],
    });
  });

  it("needs the note text and leaves the shift open without it", () => {
    const home = script("13:00 start");
    expect(run(home, "15:00", "handoff", "Rio", "--note")).toEqual([2, "", "note text required\n"]);
    expect(readShiftFile(home, "shift-20261223-1300")).toMatchObject({ endedAt: null });
  });
});
