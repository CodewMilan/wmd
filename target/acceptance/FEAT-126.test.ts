import { describe, expect, it } from "vitest";
import { at, readShiftFile, run, script } from "./helpers.ts";

const twoNotes = () =>
  script(`
    19:00 start
    19:20 note first
    19:40 note second
  `);

describe("FEAT-126 nightkit move", () => {
  it("changes a note's time and keeps notes in time order", () => {
    const home = twoNotes();
    expect(run(home, "20:00", "move", "2", "19:10")).toEqual([0, "moved (2) to 19:10\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1900")).toMatchObject({
      notes: [
        { at: at("19:10"), text: "second" },
        { at: at("19:20"), text: "first" },
      ],
    });
  });

  it("validates the new time", () => {
    expect(run(twoNotes(), "20:00", "move", "1", "7pm")).toEqual([2, "", "invalid time\n"]);
    expect(run(twoNotes(), "20:00", "move", "1")).toEqual([2, "", "invalid time\n"]);
    expect(run(twoNotes(), "20:00", "move", "1", "18:59")).toEqual([2, "", "note time before shift start\n"]);
    expect(run(twoNotes(), "20:00", "move", "1", "20:01")).toEqual([2, "", "note time in the future\n"]);
    expect(run(twoNotes(), "20:00", "move", "3", "19:30")).toEqual([2, "", "no note 3\n"]);
  });
});
