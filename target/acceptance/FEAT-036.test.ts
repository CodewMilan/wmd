import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

function threeShifts(): string {
  const home = freshHome();
  nk(home, at("10:00"), "start");
  nk(home, at("11:00"), "end");
  nk(home, at("12:00"), "start");
  nk(home, at("12:30"), "note", "one");
  nk(home, at("13:00"), "end");
  nk(home, at("17:00"), "start");
  return home;
}

describe("FEAT-036 list --open and --limit", () => {
  it("--open shows only the open shift", () => {
    expect(nk(threeShifts(), at("18:00"), "list", "--open").out).toBe("shift-20261223-1700  0 notes  open\n");
  });

  it("--open says when nothing is open", () => {
    const home = freshHome();
    nk(home, at("10:00"), "start");
    nk(home, at("11:00"), "end");
    expect(nk(home, at("18:00"), "list", "--open").out).toBe("no open shift\n");
  });

  it("--limit keeps the newest N shifts, still oldest first", () => {
    expect(nk(threeShifts(), at("18:00"), "list", "--limit", "2").out).toBe(
      "shift-20261223-1200  1 note  ended\nshift-20261223-1700  0 notes  open\n",
    );
  });

  it("rejects a bad --limit", () => {
    for (const args of [["--limit"], ["--limit", "0"], ["--limit", "two"]]) {
      const result = nk(threeShifts(), at("18:00"), "list", ...args);
      expect(result.code).toBe(2);
      expect(result.err).toBe("limit must be a positive integer\n");
    }
  });
});
