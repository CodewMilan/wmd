import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-191 tags --min", () => {
  const home = script(`
    11:00 start
    11:01 note --tag db one
    11:02 note --tag db --tag net two
    11:03 note --tag web three
  `);

  it("keeps tags used at least N times", () => {
    expect(run(home, "12:00", "tags", "--min", "2")).toEqual([0, "db  2\n", ""]);
    expect(run(home, "12:00", "tags", "--min", "9")).toEqual([0, "no tags yet\n", ""]);
  });

  it("rejects a bad N", () => {
    expect(run(home, "12:00", "tags", "--min", "two")).toEqual([2, "", "min must be a positive integer\n"]);
  });
});
