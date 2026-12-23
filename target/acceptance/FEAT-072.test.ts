import { describe, expect, it } from "vitest";
import { at, run, seed } from "./helpers.ts";

describe("FEAT-072 search --json", () => {
  const home = seed([
    ["13:00", "start"],
    ["13:10", "note", "--tag", "api", "deployed API"],
    ["13:20", "note", "coffee"],
  ]);

  it("prints matches as JSON and keeps --json out of the query", () => {
    expect(JSON.parse(run(home, "14:00", "search", "api", "--json")[1])).toEqual([
      { shift: "shift-20261223-1300", at: at("13:10"), text: "deployed API", tags: ["api"] },
    ]);
  });

  it("prints an empty array when nothing matches", () => {
    expect(run(home, "14:00", "search", "--json", "pager")).toEqual([0, "[]\n", ""]);
  });
});
