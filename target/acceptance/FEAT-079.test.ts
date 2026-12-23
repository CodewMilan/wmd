import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-079 report --brief", () => {
  const home = seed([
    ["13:00", "start"],
    ["13:30", "note", "early"],
    ["14:00", "end"],
    ["17:00", "start"],
    ["17:10", "note", "a"],
    ["17:20", "note", "b"],
  ]);

  it("prints one summary line for the latest shift", () => {
    expect(run(home, "19:05", "report", "--brief")).toEqual([0, "shift-20261223-1700 · 2 notes · 2h 05m · open\n", ""]);
  });

  it("works with --id", () => {
    expect(run(home, "19:05", "report", "--brief", "--id", "shift-20261223-1300")).toEqual([
      0,
      "shift-20261223-1300 · 1 note · 1h 00m · ended\n",
      "",
    ]);
  });

  it("fails when there are no shifts", () => {
    expect(run(freshHome(), "17:00", "report", "--brief")).toEqual([1, "", "no shifts yet\n"]);
  });
});
