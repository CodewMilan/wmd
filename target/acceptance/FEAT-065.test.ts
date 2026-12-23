import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-065 nightkit weekly", () => {
  it("says when there are no shifts", () => {
    expect(run(freshHome(), "17:00", "weekly")).toEqual([0, "no shifts yet\n", ""]);
  });

  it("groups by ISO week of the UTC start date, across the year boundary", () => {
    const home = seed([
      ["2026-12-22T10:00:00.000Z", "start"],
      ["2026-12-22T10:30:00.000Z", "note", "tuesday"],
      ["2026-12-22T11:00:00.000Z", "end"],
      ["2026-12-28T10:00:00.000Z", "start"],
      ["2026-12-28T12:00:00.000Z", "end"],
      ["2027-01-01T10:00:00.000Z", "start"],
      ["2027-01-01T10:10:00.000Z", "note", "new year"],
      ["2027-01-01T10:20:00.000Z", "note", "still here"],
      ["2027-01-01T10:30:00.000Z", "end"],
    ]);
    expect(run(home, "2027-01-02T09:00:00.000Z", "weekly")).toEqual([
      0,
      "2026-W52  1 shift  1 note  1h 00m\n2026-W53  2 shifts  2 notes  2h 30m\n",
      "",
    ]);
  });
});
