import { describe, expect, it } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-128 note --quiet", () => {
  it("saves the note without printing anything", () => {
    const home = script("15:00 start");
    expect(run(home, "15:05", "note", "--quiet", "silent", "entry")).toEqual([0, "", ""]);
    expect(readShiftFile(home, "shift-20261223-1500")).toMatchObject({ notes: [{ text: "silent entry" }] });
  });

  it("still reports errors", () => {
    expect(run(script("15:00 start"), "15:05", "note", "--quiet")).toEqual([2, "", "note text required\n"]);
  });
});
