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

describe("FEAT-054 report --all", () => {
  it("prints every shift's report, oldest first, separated by a blank line", () => {
    const home = twoShifts();
    const first = nk(home, at("18:00"), "report", "--id", "shift-20261223-1300").out;
    const second = nk(home, at("18:00"), "report", "--id", "shift-20261223-1700").out;
    expect(nk(home, at("18:00"), "report", "--all").out).toBe(`${first}\n${second}`);
  });

  it("prints a JSON array on one line with --json", () => {
    const result = nk(twoShifts(), at("18:00"), "report", "--all", "--json");
    expect(result.out.trim().includes("\n")).toBe(false);
    const parsed = JSON.parse(result.out) as Array<{ id: string; minutes: number }>;
    expect(parsed.map((r) => [r.id, r.minutes])).toEqual([
      ["shift-20261223-1300", 60],
      ["shift-20261223-1700", 60],
    ]);
  });

  it("fails when there are no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "report", "--all");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no shifts yet\n");
  });
});
