import { describe, expect, it } from "vitest";
import { freshHome, run } from "./helpers.ts";

describe("FEAT-083 nightkit now", () => {
  it("prints the current UTC date and minute", () => {
    expect(run(freshHome(), "17:05", "now")).toEqual([0, "2026-12-23 17:05 UTC\n", ""]);
    expect(run(freshHome(), "2027-01-01T00:00:59.000Z", "now")).toEqual([0, "2027-01-01 00:00 UTC\n", ""]);
  });
});
