import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-162 daily --json", () => {
  it("prints one object per UTC day", () => {
    const home = script(`
      2026-12-22T21:00:00.000Z start
      2026-12-22T21:30:00.000Z note evening
      2026-12-22T23:00:00.000Z end
      01:00 start
      02:00 end
    `);
    expect(JSON.parse(run(home, "03:00", "daily", "--json")[1])).toEqual([
      { day: "2026-12-22", shifts: 1, notes: 1, minutes: 120 },
      { day: "2026-12-23", shifts: 1, notes: 0, minutes: 60 },
    ]);
    expect(run(freshHome(), "03:00", "daily", "--json")).toEqual([0, "[]\n", ""]);
  });
});
