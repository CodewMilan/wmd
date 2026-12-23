import { describe, expect, it } from "vitest";
import { clock, formatDuration, plural, shiftIdFor } from "../src/format.ts";

describe("format", () => {
  it("formatDuration rounds down to whole minutes", () => {
    expect(formatDuration(0)).toBe("0h 00m");
    expect(formatDuration(59_999)).toBe("0h 00m");
    expect(formatDuration(6.5 * 3_600_000)).toBe("6h 30m");
  });

  it("shiftIdFor uses UTC", () => {
    expect(shiftIdFor("2026-12-23T17:05:00.000Z")).toBe("shift-20261223-1705");
  });

  it("clock prints HH:MM in UTC", () => {
    expect(clock("2026-12-23T07:09:00.000Z")).toBe("07:09");
  });

  it("plural handles 0, 1 and many", () => {
    expect(plural(0, "note")).toBe("0 notes");
    expect(plural(1, "note")).toBe("1 note");
    expect(plural(2, "shift")).toBe("2 shifts");
  });
});
