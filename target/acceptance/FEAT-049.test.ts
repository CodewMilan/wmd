import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-049 start --at", () => {
  it("backdates the start, and the id follows the start time", () => {
    const home = freshHome();
    const result = nk(home, at("17:00"), "start", "--at", "16:30");
    expect(result.code).toBe(0);
    expect(result.out).toBe("started shift-20261223-1630\n");
    expect(readShiftFile(home, "shift-20261223-1630")).toMatchObject({ startedAt: at("16:30"), endedAt: null });
    expect(nk(home, at("17:00"), "status").out).toBe("shift shift-20261223-1630 · open · 0 notes · 0h 30m\n");
  });

  it("rejects a malformed or missing time", () => {
    for (const args of [["--at", "24:00"], ["--at", "9:00"], ["--at"]]) {
      const result = nk(freshHome(), at("17:00"), "start", ...args);
      expect(result.code).toBe(2);
      expect(result.err).toBe("invalid --at value\n");
    }
  });

  it("rejects a start in the future", () => {
    const result = nk(freshHome(), at("17:00"), "start", "--at", "17:01");
    expect(result.code).toBe(2);
    expect(result.err).toBe("start time in the future\n");
  });
});
