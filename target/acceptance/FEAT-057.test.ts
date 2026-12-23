import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-057 search --tag", () => {
  const home = seed([
    ["13:00", "start"],
    ["13:10", "note", "--tag", "deploy", "deployed api"],
    ["13:20", "note", "--tag", "deploy", "deployed web"],
    ["13:30", "note", "api slow"],
  ]);

  it("filters by tag alone", () => {
    expect(run(home, "14:00", "search", "--tag", "deploy")).toEqual([
      0,
      "shift-20261223-1300  13:10  deployed api\nshift-20261223-1300  13:20  deployed web\n",
      "",
    ]);
  });

  it("combines a query with a case-insensitive tag", () => {
    expect(run(home, "14:00", "search", "api", "--tag", "Deploy")).toEqual([
      0,
      "shift-20261223-1300  13:10  deployed api\n",
      "",
    ]);
  });

  it("reports no matches and rejects a missing tag value", () => {
    expect(run(home, "14:00", "search", "--tag", "db")).toEqual([0, "no matches\n", ""]);
    expect(run(home, "14:00", "search", "api", "--tag")).toEqual([2, "", "tag value required\n"]);
  });
});
