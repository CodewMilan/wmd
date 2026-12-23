import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-215 checklist --open", () => {
  it("lists only items that are not done, keeping their numbers", () => {
    const home = script(`
      11:00 start
      11:01 checklist add first
      11:02 checklist add second
      11:03 checklist add third
      11:04 checklist done 2
    `);
    expect(run(home, "11:30", "checklist", "--open")).toEqual([0, "[ ] 1 first\n[ ] 3 third\n", ""]);
  });

  it("says when everything is done", () => {
    const home = script(`
      11:00 start
      11:01 checklist add only
      11:02 checklist done 1
    `);
    expect(run(home, "11:30", "checklist", "--open")).toEqual([0, "no open items\n", ""]);
  });
});
