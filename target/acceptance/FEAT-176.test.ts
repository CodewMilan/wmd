import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-176 list --min-notes", () => {
  const home = script(`
    07:00 start
    07:05 note one
    08:00 end
    09:00 start
    09:05 note two
    09:06 note three
  `);

  it("keeps shifts with at least N notes", () => {
    expect(run(home, "10:00", "list", "--min-notes", "2")).toEqual([0, "shift-20261223-0900  2 notes  open\n", ""]);
    expect(run(home, "10:00", "list", "--min-notes", "5")).toEqual([0, "no shifts match\n", ""]);
  });

  it("rejects a bad N", () => {
    expect(run(home, "10:00", "list", "--min-notes", "x")).toEqual([2, "", "min-notes must be a positive integer\n"]);
  });
});
