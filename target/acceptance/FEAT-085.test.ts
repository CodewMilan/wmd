import { describe, expect, it } from "vitest";
import { readShiftFile, run, seed } from "./helpers.ts";

describe("FEAT-085 tag characters", () => {
  it("accepts lowercase letters, digits and dashes after lowercasing", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:10", "note", "--tag", "on-call", "--tag", "P1", "x")).toEqual([0, "noted (1)\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ notes: [{ tags: ["on-call", "p1"] }] });
  });

  it.each(["db!", "Two Words", "a/b"])("rejects %s", (tag) => {
    expect(run(seed([["17:00", "start"]]), "17:10", "note", "--tag", tag, "x")).toEqual([
      2,
      "",
      `invalid tag: ${tag.toLowerCase()}\n`,
    ]);
  });
});
