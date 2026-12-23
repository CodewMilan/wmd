import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-067 nightkit busiest", () => {
  it("says when there are no notes", () => {
    expect(run(freshHome(), "17:00", "busiest")).toEqual([0, "no notes yet\n", ""]);
  });

  it("names the UTC hour with the most notes, earliest on a tie", () => {
    const notes = ["17:05", "17:30", "17:50", "18:10", "23:10", "23:20", "23:30"].map((time, i) => [time, "note", `n${i}`]);
    const home = seed([["17:00", "start"], ...notes]);
    expect(run(home, "23:45", "busiest")).toEqual([0, "busiest hour: 17:00-18:00 (3 notes)\n", ""]);
  });

  it("wraps the last hour to midnight and uses the singular", () => {
    const home = seed([["23:00", "start"], ["23:15", "note", "late"]]);
    expect(run(home, "23:30", "busiest")).toEqual([0, "busiest hour: 23:00-00:00 (1 note)\n", ""]);
  });
});
