import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-177 report --last", () => {
  const home = script(`
    12:00 start
    12:01 note oldest
    12:02 note middle
    12:03 note newest
  `);

  it("shows only the last N notes", () => {
    const out = run(home, "13:00", "report", "--last", "2")[1];
    expect(out).toContain("Notes: 2\n\n- 12:02 middle\n- 12:03 newest\n");
    expect(out).not.toContain("oldest");
  });

  it("rejects a bad N", () => {
    expect(run(home, "13:00", "report", "--last", "0")).toEqual([2, "", "last must be a positive integer\n"]);
  });
});
