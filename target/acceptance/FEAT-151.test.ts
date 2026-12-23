import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-151 search --regex", () => {
  const home = script(`
    22:00 start
    22:05 note "Disk 91% on db-1"
    22:10 note "disk 40% on web-2"
    22:15 note "all quiet"
  `);

  it("matches notes against a case-insensitive pattern", () => {
    expect(run(home, "23:00", "search", "--regex", "disk 9\\d%")).toEqual([
      0,
      "shift-20261223-2200  22:05  Disk 91% on db-1\n",
      "",
    ]);
    expect(run(home, "23:00", "search", "--regex", "^nothing$")).toEqual([0, "no matches\n", ""]);
  });

  it("rejects a bad or missing pattern", () => {
    expect(run(home, "23:00", "search", "--regex", "(")).toEqual([2, "", "invalid regex\n"]);
    expect(run(home, "23:00", "search", "--regex")).toEqual([2, "", "regex value required\n"]);
  });
});
