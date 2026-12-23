import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-111 severity in the report", () => {
  it("marks severity after the pinned marker", () => {
    const home = seed([
      ["17:00", "start"],
      ["17:10", "note", "--sev", "1", "--tag", "db", "db down"],
      ["17:20", "note", "--sev", "3", "slow query"],
      ["17:30", "note", "coffee"],
      ["17:31", "pin", "1"],
    ]);
    const out = run(home, "18:00", "report")[1];
    expect(out).toContain("- 17:10 [pinned] [sev1] db down #db\n");
    expect(out).toContain("- 17:20 [sev3] slow query\n");
    expect(out).toContain("- 17:30 coffee\n");
  });
});
