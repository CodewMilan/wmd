import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-113 nightkit summary", () => {
  it("summarizes an empty home", () => {
    expect(run(freshHome(), "17:00", "summary")).toEqual([0, "0 shifts · 0 notes · 0 incidents (0 open) · 0 handoffs\n", ""]);
  });

  it("uses singulars and counts open incidents", () => {
    const home = seed([["10:00", "start"], ["10:05", "note", "a"], ["10:10", "incident", "open", "x"], ["11:00", "handoff", "Sam"]]);
    expect(run(home, "12:00", "summary")[1]).toBe("1 shift · 1 note · 1 incident (1 open) · 1 handoff\n");
  });

  it("totals everything across shifts", () => {
    const home = seed([
      ["10:00", "start"],
      ["10:05", "incident", "open", "x"],
      ["10:20", "incident", "close", "1"],
      ["11:00", "end"],
      ["12:00", "start"],
      ["12:05", "note", "a"],
      ["12:06", "note", "b"],
      ["12:10", "incident", "open", "y"],
    ]);
    expect(run(home, "13:00", "summary")[1]).toBe("2 shifts · 2 notes · 2 incidents (1 open) · 0 handoffs\n");
  });
});
