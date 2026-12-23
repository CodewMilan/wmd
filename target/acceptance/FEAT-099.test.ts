import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-099 nightkit today", () => {
  it("lists today's notes from every shift, oldest first", () => {
    const home = seed([
      ["2026-12-22T22:00:00.000Z", "start"],
      ["2026-12-22T23:50:00.000Z", "note", "yesterday"],
      ["2026-12-23T00:10:00.000Z", "note", "after midnight"],
      ["2026-12-23T01:00:00.000Z", "end"],
      ["09:00", "start"],
      ["09:30", "note", "morning"],
    ]);
    expect(run(home, "10:00", "today")).toEqual([0, "00:10  after midnight\n09:30  morning\n", ""]);
  });

  it("says when nothing was noted today", () => {
    const home = seed([["2026-12-22T10:00:00.000Z", "start"], ["2026-12-22T10:05:00.000Z", "note", "old"]]);
    expect(run(home, "10:00", "today")).toEqual([0, "no notes today\n", ""]);
  });
});
