import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-066 nightkit average", () => {
  it("averages ended shifts only", () => {
    const home = seed([
      ["10:00", "start"],
      ["10:30", "note", "a"],
      ["11:00", "end"],
      ["12:00", "start"],
      ["12:10", "note", "b"],
      ["12:20", "note", "c"],
      ["14:00", "end"],
      ["15:00", "start"],
      ["15:10", "note", "ignored while open"],
    ]);
    expect(run(home, "16:00", "average")).toEqual([
      0,
      "ended shifts: 2\naverage duration: 1h 30m\naverage notes: 1.5\n",
      "",
    ]);
  });

  it("rounds the duration down and the note average to one decimal", () => {
    const home = seed([
      ["10:00", "start"],
      ["10:45", "end"],
      ["11:00", "start"],
      ["11:10", "note", "x"],
      ["11:30", "end"],
      ["12:00", "start"],
      ["12:20", "end"],
    ]);
    expect(run(home, "13:00", "average")[1]).toBe("ended shifts: 3\naverage duration: 0h 31m\naverage notes: 0.3\n");
  });

  it("says when nothing has ended", () => {
    expect(run(seed([["10:00", "start"]]), "11:00", "average")).toEqual([0, "no ended shifts\n", ""]);
  });
});
