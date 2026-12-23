import { describe, expect, it } from "vitest";
import { freshHome, readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-139 checklist clear", () => {
  it("removes done items and keeps the rest in order", () => {
    const home = script(`
      14:00 start
      14:01 checklist add alpha
      14:02 checklist add beta
      14:03 checklist add gamma
      14:04 checklist done 1
      14:05 checklist done 3
    `);
    expect(run(home, "14:10", "checklist", "clear")).toEqual([0, "cleared 2 items\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1400")).toMatchObject({ checklist: [{ text: "beta", done: false }] });
    expect(run(home, "14:11", "checklist", "clear")).toEqual([0, "cleared 0 items\n", ""]);
  });

  it("needs an open shift", () => {
    expect(run(freshHome(), "14:00", "checklist", "clear")).toEqual([1, "", "no open shift\n"]);
  });
});
