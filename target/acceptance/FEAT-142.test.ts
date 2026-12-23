import { describe, expect, it } from "vitest";
import { at, run, script } from "./helpers.ts";

describe("FEAT-142 today --json", () => {
  it("prints today's notes as JSON", () => {
    const home = script(`
      2026-12-22T21:00:00.000Z start
      2026-12-22T21:30:00.000Z note old
      00:15 note fresh
    `);
    expect(run(home, "01:00", "today", "--json")).toEqual([
      0,
      `${JSON.stringify([{ shift: "shift-20261222-2100", at: at("00:15"), text: "fresh" }])}\n`,
      "",
    ]);
    expect(run(home, "2026-12-25T01:00:00.000Z", "today", "--json")).toEqual([0, "[]\n", ""]);
  });
});
