import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

const parsed = (out: string): unknown => {
  expect(out.trim().includes("\n")).toBe(false);
  return JSON.parse(out);
};

describe("FEAT-070 stats --json", () => {
  it("prints zeros and a null longest with no shifts", () => {
    expect(parsed(run(freshHome(), "17:00", "stats", "--json")[1])).toEqual({ shifts: 0, notes: 0, open: 0, longest: null });
  });

  it("matches the text stats as one JSON line", () => {
    const home = seed([
      ["10:00", "start"],
      ["10:30", "note", "one"],
      ["11:00", "end"],
      ["12:00", "start"],
      ["12:10", "note", "two"],
      ["12:20", "note", "three"],
      ["18:30", "end"],
      ["20:00", "start"],
    ]);
    expect(parsed(run(home, "21:00", "stats", "--json")[1])).toEqual({
      shifts: 3,
      notes: 3,
      open: 1,
      longest: { id: "shift-20261223-1200", minutes: 390 },
    });
  });
});
