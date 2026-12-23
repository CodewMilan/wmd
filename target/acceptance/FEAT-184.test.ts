import { describe, expect, it } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

const threeItems = () =>
  script(`
    17:00 start
    17:01 checklist add alpha
    17:02 checklist add beta
    17:03 checklist add gamma
  `);

describe("FEAT-184 checklist remove", () => {
  it("removes one item by number", () => {
    const home = threeItems();
    expect(run(home, "17:10", "checklist", "remove", "2")).toEqual([0, "item 2 removed: beta\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      checklist: [{ text: "alpha" }, { text: "gamma" }],
    });
  });

  it("checks the item number", () => {
    expect(run(threeItems(), "17:10", "checklist", "remove", "5")).toEqual([2, "", "no item 5\n"]);
    expect(run(threeItems(), "17:10", "checklist", "remove")).toEqual([2, "", "item number required\n"]);
  });
});
