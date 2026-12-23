import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-071 tags --json", () => {
  it("prints an empty array when nothing is tagged", () => {
    expect(run(seed([["13:00", "start"], ["13:10", "note", "plain"]]), "14:00", "tags", "--json")).toEqual([0, "[]\n", ""]);
  });

  it("prints tag counts in the same order as the text output", () => {
    const home = seed([
      ["13:00", "start"],
      ["13:10", "note", "--tag", "deploy", "--tag", "db", "x"],
      ["13:20", "note", "--tag", "deploy", "y"],
    ]);
    expect(JSON.parse(run(home, "14:00", "tags", "--json")[1])).toEqual([
      { tag: "deploy", count: 2 },
      { tag: "db", count: 1 },
    ]);
  });
});
