import { describe, expect, it } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-138 checklist undone", () => {
  it("reopens a done item, and refuses one that is not done", () => {
    const home = script(`
      08:00 start
      08:01 checklist add "swap disks"
      08:02 checklist done 1
    `);
    expect(run(home, "08:03", "checklist", "undone", "1")).toEqual([0, "item 1 reopened\n", ""]);
    expect(readShiftFile(home, "shift-20261223-0800")).toMatchObject({ checklist: [{ text: "swap disks", done: false }] });
    expect(run(home, "08:04", "checklist", "undone", "1")).toEqual([1, "", "item 1 is not done\n"]);
    expect(run(home, "08:04", "checklist", "undone", "7")).toEqual([2, "", "no item 7\n"]);
  });
});
