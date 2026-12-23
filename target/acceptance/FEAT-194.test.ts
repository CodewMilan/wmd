import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-194 nightkit hours", () => {
  it("counts notes per UTC hour, skipping empty hours", () => {
    const home = script(`
      2026-12-22T23:30:00.000Z start
      2026-12-22T23:40:00.000Z note late
      00:10 note a
      00:20 note b
      02:05 note c
    `);
    expect(run(home, "03:00", "hours")).toEqual([0, "00:00  2\n02:00  1\n23:00  1\n", ""]);
  });

  it("says when there are no notes", () => {
    expect(run(freshHome(), "03:00", "hours")).toEqual([0, "no notes yet\n", ""]);
  });
});
