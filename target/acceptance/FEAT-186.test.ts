import { describe, expect, it } from "vitest";
import { freshHome, readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-186 checklist done --all", () => {
  it("marks every open item done", () => {
    const home = script(`
      23:00 start
      23:01 checklist add one
      23:02 checklist add two
      23:03 checklist add three
      23:04 checklist done 1
    `);
    expect(run(home, "23:10", "checklist", "done", "--all")).toEqual([0, "marked 2 items done\n", ""]);
    expect(readShiftFile(home, "shift-20261223-2300")).toMatchObject({
      checklist: [{ done: true }, { done: true }, { done: true }],
    });
    expect(run(home, "23:11", "checklist", "done", "--all")).toEqual([0, "marked 0 items done\n", ""]);
  });

  it("needs an open shift", () => {
    expect(run(freshHome(), "23:10", "checklist", "done", "--all")).toEqual([1, "", "no open shift\n"]);
  });
});
