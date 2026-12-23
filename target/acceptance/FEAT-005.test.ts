import { describe, expect, it } from "vitest";
import { clock, formatDuration, plural, shiftIdFor } from "../src/format.ts";

const MINUTE = 60_000;

describe("FEAT-005 formatting helpers", () => {
  it("formats durations as hours and two-digit minutes", () => {
    expect(formatDuration(0)).toBe("0h 00m");
    expect(formatDuration(59_999)).toBe("0h 00m");
    expect(formatDuration(5 * MINUTE)).toBe("0h 05m");
    expect(formatDuration(125 * MINUTE + 30_000)).toBe("2h 05m");
    expect(formatDuration(30 * 60 * MINUTE)).toBe("30h 00m");
  });

  it("builds shift ids from the UTC start time", () => {
    expect(shiftIdFor("2026-12-23T17:05:00.000Z")).toBe("shift-20261223-1705");
    expect(shiftIdFor("2027-01-02T03:04:59.000Z")).toBe("shift-20270102-0304");
  });

  it("prints the UTC clock time", () => {
    expect(clock("2026-12-23T07:09:00.000Z")).toBe("07:09");
  });

  it("pluralizes counts", () => {
    expect(plural(0, "note")).toBe("0 notes");
    expect(plural(1, "note")).toBe("1 note");
    expect(plural(2, "shift")).toBe("2 shifts");
  });
});
