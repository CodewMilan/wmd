import { describe, expect, it } from "vitest";
import { at, run, script } from "./helpers.ts";

describe("FEAT-157 timeline --json", () => {
  it("prints notes with the minutes since the previous entry", () => {
    const home = script(`
      02:00 start
      02:10 note first
      02:40 note second
    `);
    expect(JSON.parse(run(home, "03:00", "timeline", "--json")[1])).toEqual([
      { at: at("02:10"), gapMinutes: 10, text: "first" },
      { at: at("02:40"), gapMinutes: 30, text: "second" },
    ]);
    expect(run(script("02:00 start"), "03:00", "timeline", "--json")).toEqual([0, "[]\n", ""]);
  });
});
