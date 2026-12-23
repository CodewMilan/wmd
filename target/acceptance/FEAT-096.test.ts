import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-096 links in the report", () => {
  it("puts the link in parentheses after the text and before the tags", () => {
    const home = seed([
      ["17:00", "start"],
      ["17:10", "note", "--tag", "deploy", "--link", "https://ci.example/run/42", "deployed api"],
      ["17:20", "note", "coffee"],
    ]);
    const out = run(home, "18:00", "report")[1];
    expect(out).toContain("- 17:10 deployed api (https://ci.example/run/42) #deploy\n");
    expect(out).toContain("- 17:20 coffee\n");
  });
});
