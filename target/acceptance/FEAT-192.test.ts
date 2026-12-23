import { describe, expect, it } from "vitest";
import { freshHome, readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-192 rm --tag", () => {
  it("removes every note with the tag from the open shift", () => {
    const home = script(`
      13:00 start
      13:01 note --tag noise a
      13:02 note keep
      13:03 note --tag NOISE b
    `);
    expect(run(home, "13:10", "rm", "--tag", "noise")).toEqual([0, "removed 2 notes\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1300")).toMatchObject({ notes: [{ text: "keep" }] });
    expect(run(home, "13:11", "rm", "--tag", "noise")).toEqual([0, "removed 0 notes\n", ""]);
  });

  it("needs a tag and an open shift", () => {
    expect(run(script("13:00 start"), "13:10", "rm", "--tag")).toEqual([2, "", "tag value required\n"]);
    expect(run(freshHome(), "13:10", "rm", "--tag", "x")).toEqual([1, "", "no open shift\n"]);
  });
});
