import { describe, expect, it } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-218 edit --last", () => {
  it("replaces the text of the open shift's last note", () => {
    const home = script(`
      18:00 start
      18:05 note first
      18:10 note "tyop here"
    `);
    expect(run(home, "18:20", "edit", "--last", "typo", "here")).toEqual([0, "edited (2): typo here\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1800")).toMatchObject({ notes: [{ text: "first" }, { text: "typo here" }] });
  });

  it("needs a note to edit", () => {
    expect(run(script("18:00 start"), "18:20", "edit", "--last", "x")).toEqual([1, "", "no notes to edit\n"]);
  });
});
