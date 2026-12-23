import { describe, expect, it } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

const oneNote = () =>
  script(`
    10:00 start
    10:05 note "disk at 80%"
  `);

describe("FEAT-166 edit --append", () => {
  it("appends text to a note with a space", () => {
    const home = oneNote();
    expect(run(home, "10:10", "edit", "--append", "1", "now", "85%")).toEqual([0, "edited (1): disk at 80% now 85%\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1000")).toMatchObject({ notes: [{ text: "disk at 80% now 85%" }] });
  });

  it("keeps the edit errors", () => {
    expect(run(oneNote(), "10:10", "edit", "--append", "1")).toEqual([2, "", "note text required\n"]);
    expect(run(oneNote(), "10:10", "edit", "--append", "2", "x")).toEqual([2, "", "no note 2\n"]);
  });
});
