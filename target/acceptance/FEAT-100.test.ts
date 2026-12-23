import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-100 nightkit compare", () => {
  const home = seed([
    ["10:00", "start"],
    ["10:10", "note", "a"],
    ["10:20", "note", "b"],
    ["11:00", "end"],
    ["12:00", "start"],
    ["12:10", "note", "c"],
    ["12:20", "note", "d"],
    ["12:30", "note", "e"],
  ]);
  const first = "shift-20261223-1000";
  const second = "shift-20261223-1200";

  it("shows both shifts and the difference second minus first", () => {
    expect(run(home, "14:05", "compare", first, second)).toEqual([
      0,
      `${first}: 1h 00m, 2 notes\n${second}: 2h 05m, 3 notes\ndifference: +1h 05m, +1 note\n`,
      "",
    ]);
    expect(run(home, "14:05", "compare", second, first)[1]).toContain("difference: -1h 05m, -1 note\n");
    expect(run(home, "14:05", "compare", first, first)[1]).toContain("difference: +0h 00m, +0 notes\n");
  });

  it("rejects unknown ids and missing arguments", () => {
    expect(run(home, "14:05", "compare", first, "shift-20990101-0000")).toEqual([1, "", "unknown shift: shift-20990101-0000\n"]);
    expect(run(home, "14:05", "compare", first)).toEqual([2, "", "usage: nightkit compare <id> <id>\n"]);
  });
});
