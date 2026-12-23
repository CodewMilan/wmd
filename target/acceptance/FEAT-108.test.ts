import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-108 tags --limit", () => {
  const home = seed([
    ["13:00", "start"],
    ["13:10", "note", "--tag", "deploy", "--tag", "db", "--tag", "api", "one"],
    ["13:20", "note", "--tag", "deploy", "--tag", "db", "two"],
    ["13:30", "note", "--tag", "deploy", "three"],
  ]);

  it("keeps only the top N tags", () => {
    expect(run(home, "14:00", "tags", "--limit", "2")).toEqual([0, "deploy  3\ndb  2\n", ""]);
    expect(run(home, "14:00", "tags", "--limit", "9")).toEqual([0, "deploy  3\ndb  2\napi  1\n", ""]);
  });

  it("rejects a bad limit", () => {
    for (const value of ["0", "x"]) {
      expect(run(home, "14:00", "tags", "--limit", value)).toEqual([2, "", "limit must be a positive integer\n"]);
    }
  });
});
