import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

function twoShifts(): string {
  const home = freshHome();
  nk(home, at("13:00"), "start");
  nk(home, at("13:30"), "note", "early");
  nk(home, at("14:00"), "end");
  nk(home, at("17:00"), "start");
  nk(home, at("17:10"), "note", "late");
  return home;
}

describe("FEAT-016 report --id", () => {
  it("reports a specific shift", () => {
    const out = nk(twoShifts(), at("18:00"), "report", "--id", "shift-20261223-1300").out;
    expect(out).toContain("# Shift shift-20261223-1300\n");
    expect(out).toContain("- 13:30 early\n");
    expect(out).not.toContain("late");
  });

  it("works with --json", () => {
    const parsed = JSON.parse(nk(twoShifts(), at("18:00"), "report", "--json", "--id", "shift-20261223-1300").out) as {
      id: string;
    };
    expect(parsed.id).toBe("shift-20261223-1300");
  });

  it("fails for an unknown shift", () => {
    const result = nk(twoShifts(), at("18:00"), "report", "--id", "shift-20990101-0000");
    expect(result.code).toBe(1);
    expect(result.err).toBe("unknown shift: shift-20990101-0000\n");
  });

  it("rejects --id without a value", () => {
    const result = nk(twoShifts(), at("18:00"), "report", "--id");
    expect(result.code).toBe(2);
    expect(result.err).toBe("id value required\n");
  });
});
