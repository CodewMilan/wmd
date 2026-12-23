import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-131 nightkit heatmap", () => {
  it("counts notes per UTC weekday, Monday first", () => {
    const home = script(`
      2026-12-21T09:00:00.000Z start
      2026-12-21T09:10:00.000Z note monday
      2026-12-21T23:59:00.000Z note "late monday"
      2026-12-22T00:01:00.000Z note tuesday
      2026-12-22T01:00:00.000Z end
      2026-12-27T10:00:00.000Z start
      2026-12-27T10:30:00.000Z note sunday
    `);
    expect(run(home, "2026-12-27T11:00:00.000Z", "heatmap")).toEqual([
      0,
      "Mon  2\nTue  1\nWed  0\nThu  0\nFri  0\nSat  0\nSun  1\n",
      "",
    ]);
  });

  it("prints zeros with no notes", () => {
    expect(run(freshHome(), "08:00", "heatmap")[1]).toBe("Mon  0\nTue  0\nWed  0\nThu  0\nFri  0\nSat  0\nSun  0\n");
  });
});
