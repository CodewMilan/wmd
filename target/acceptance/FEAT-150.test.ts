import { describe, expect, it } from "vitest";
import { freshHome, readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-150 undo --dry-run", () => {
  it("shows what undo would remove without changing anything", () => {
    const home = script(`
      16:00 start
      16:10 note keep
      16:20 note "maybe drop"
    `);
    expect(run(home, "16:30", "undo", "--dry-run")).toEqual([0, "would remove: maybe drop\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1600")).toMatchObject({ notes: [{ text: "keep" }, { text: "maybe drop" }] });
  });

  it("reports the same errors as undo", () => {
    expect(run(script("16:00 start"), "16:30", "undo", "--dry-run")).toEqual([1, "", "nothing to undo\n"]);
    expect(run(freshHome(), "16:30", "undo", "--dry-run")).toEqual([1, "", "no open shift\n"]);
  });
});
