import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

function threeEndedAndOneOpen(): string {
  const home = freshHome();
  for (const [start, end] of [
    ["10:00", "11:00"],
    ["12:00", "13:00"],
    ["14:00", "15:00"],
  ]) {
    nk(home, at(start), "start");
    nk(home, at(end), "end");
  }
  nk(home, at("16:00"), "start");
  return home;
}

describe("FEAT-024 nightkit prune", () => {
  it("keeps the newest ended shifts and never deletes the open one", () => {
    const home = threeEndedAndOneOpen();
    const result = nk(home, at("17:00"), "prune", "--keep", "1");
    expect(result.code).toBe(0);
    expect(result.out).toBe("pruned 2\n");
    expect(readShiftFile(home, "shift-20261223-1000")).toBeNull();
    expect(readShiftFile(home, "shift-20261223-1200")).toBeNull();
    expect(readShiftFile(home, "shift-20261223-1400")).not.toBeNull();
    expect(readShiftFile(home, "shift-20261223-1600")).not.toBeNull();
  });

  it("prunes nothing when keep covers everything", () => {
    expect(nk(threeEndedAndOneOpen(), at("17:00"), "prune", "--keep", "5").out).toBe("pruned 0\n");
  });

  it("rejects a missing or invalid --keep", () => {
    for (const args of [["prune"], ["prune", "--keep"], ["prune", "--keep", "-1"], ["prune", "--keep", "two"]]) {
      const result = nk(threeEndedAndOneOpen(), at("17:00"), ...args);
      expect(result.code).toBe(2);
      expect(result.err).toBe("keep must be a non-negative integer\n");
    }
  });
});
