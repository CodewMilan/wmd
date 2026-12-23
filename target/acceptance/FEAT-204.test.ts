import { describe, expect, it } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

const threeNotes = () =>
  script(`
    21:00 start
    21:01 note keep
    21:02 note drop1
    21:03 note drop2
  `);

describe("FEAT-204 undo <n>", () => {
  it("removes the last N notes", () => {
    const home = threeNotes();
    expect(run(home, "21:10", "undo", "2")).toEqual([0, "removed 2 notes\n", ""]);
    expect(readShiftFile(home, "shift-20261223-2100")).toMatchObject({ notes: [{ text: "keep" }] });
  });

  it("refuses to remove more notes than exist, and bad numbers", () => {
    expect(run(threeNotes(), "21:10", "undo", "4")).toEqual([1, "", "only 3 notes to undo\n"]);
    expect(run(threeNotes(), "21:10", "undo", "zero")).toEqual([2, "", "n must be a positive integer\n"]);
  });
});
