import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

function openAt1700(): string {
  const home = freshHome();
  nk(home, at("17:00"), "start");
  return home;
}

describe("FEAT-025 note --at", () => {
  it("backdates a note and keeps notes in time order", () => {
    const home = openAt1700();
    nk(home, at("17:20"), "note", "second");
    expect(nk(home, at("17:30"), "note", "--at", "17:10", "first").out).toBe("noted (2)\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      notes: [
        { at: at("17:10"), text: "first", tags: [] },
        { at: at("17:20"), text: "second", tags: [] },
      ],
    });
  });

  it("rejects a malformed or missing time", () => {
    for (const args of [
      ["--at", "25:00", "x"],
      ["--at", "7:5", "x"],
      ["--at", "noon", "x"],
      ["x", "--at"],
    ]) {
      const result = nk(openAt1700(), at("18:00"), "note", ...args);
      expect(result.code).toBe(2);
      expect(result.err).toBe("invalid --at value\n");
    }
  });

  it("rejects times before the shift started or in the future", () => {
    const before = nk(openAt1700(), at("18:00"), "note", "--at", "16:59", "x");
    expect(before.code).toBe(2);
    expect(before.err).toBe("note time before shift start\n");
    const future = nk(openAt1700(), at("18:00"), "note", "--at", "18:01", "x");
    expect(future.code).toBe(2);
    expect(future.err).toBe("note time in the future\n");
  });
});
