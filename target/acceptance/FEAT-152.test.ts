import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-152 search --limit", () => {
  const home = script(`
    05:00 start
    05:01 note "cache miss a"
    05:02 note "cache miss b"
    05:03 note "cache miss c"
  `);

  it("keeps only the first N matches", () => {
    expect(run(home, "06:00", "search", "cache", "--limit", "2")).toEqual([
      0,
      "shift-20261223-0500  05:01  cache miss a\nshift-20261223-0500  05:02  cache miss b\n",
      "",
    ]);
  });

  it("rejects a bad limit", () => {
    expect(run(home, "06:00", "search", "cache", "--limit", "0")).toEqual([2, "", "limit must be a positive integer\n"]);
  });
});
