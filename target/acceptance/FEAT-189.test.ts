import { describe, expect, it } from "vitest";
import { at, readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-189 note --ago", () => {
  it("records the note N minutes before now, in time order", () => {
    const home = script(`
      09:00 start
      09:50 note recent
    `);
    expect(run(home, "10:00", "note", "--ago", "30", "backdated")).toEqual([0, "noted (2)\n", ""]);
    expect(readShiftFile(home, "shift-20261223-0900")).toMatchObject({
      notes: [{ at: at("09:30"), text: "backdated" }, { text: "recent" }],
    });
  });

  it("validates the minutes", () => {
    const home = script("09:00 start");
    expect(run(home, "10:00", "note", "--ago", "soon", "x")).toEqual([2, "", "ago must be a positive integer\n"]);
    expect(run(home, "10:00", "note", "--ago", "90", "x")).toEqual([2, "", "note time before shift start\n"]);
  });
});
