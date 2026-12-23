import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-048 note length limit", () => {
  it("accepts a note of exactly 280 characters", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    expect(nk(home, at("17:10"), "note", "a".repeat(280)).out).toBe("noted (1)\n");
  });

  it("rejects a longer note and stores nothing", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("17:10"), "note", "a".repeat(281));
    expect(result.code).toBe(2);
    expect(result.err).toBe("note too long (max 280 characters)\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ notes: [] });
  });

  it("counts the joined text, not each word", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("17:10"), "note", "a".repeat(140), "b".repeat(140));
    expect(result.code).toBe(2);
    expect(result.err).toBe("note too long (max 280 characters)\n");
  });
});
