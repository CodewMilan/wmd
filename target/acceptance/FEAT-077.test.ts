import { describe, expect, it } from "vitest";
import { at, freshHome, readShiftFile, run } from "./helpers.ts";

describe("FEAT-077 start --note", () => {
  it("opens the shift with a first note at the start time", () => {
    const home = freshHome();
    expect(run(home, "17:00", "start", "--note", "taking", "over", "from", "Sam")).toEqual([
      0,
      "started shift-20261223-1700\n",
      "",
    ]);
    expect(readShiftFile(home, "shift-20261223-1700")).toEqual({
      id: "shift-20261223-1700",
      startedAt: at("17:00"),
      endedAt: null,
      notes: [{ at: at("17:00"), text: "taking over from Sam", tags: [] }],
    });
  });

  it("creates nothing when the note text is missing", () => {
    const home = freshHome();
    expect(run(home, "17:00", "start", "--note")).toEqual([2, "", "note text required\n"]);
    expect(readShiftFile(home, "shift-20261223-1700")).toBeNull();
  });
});
