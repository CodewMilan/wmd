import { describe, expect, it } from "vitest";
import { readShiftFile, run, seed } from "./helpers.ts";

const tagFlags = (...tags: string[]) => tags.flatMap((tag) => ["--tag", tag]);

describe("FEAT-084 at most five tags per note", () => {
  it("rejects a sixth distinct tag and saves nothing", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:10", "note", ...tagFlags("a", "b", "c", "d", "e", "f"), "too many")).toEqual([
      2,
      "",
      "at most 5 tags per note\n",
    ]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ notes: [] });
  });

  it("allows five, and counts tags after de-duplication", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:10", "note", ...tagFlags("a", "b", "c", "d", "e"), "five")).toEqual([0, "noted (1)\n", ""]);
    expect(run(home, "17:11", "note", ...tagFlags("a", "A", "b", "c", "d", "e"), "dupes")).toEqual([0, "noted (2)\n", ""]);
  });
});
