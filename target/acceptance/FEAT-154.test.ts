import { describe, expect, it } from "vitest";
import { at, freshHome, run, script } from "./helpers.ts";

describe("FEAT-154 urgent --json", () => {
  it("prints sev 1 notes as JSON", () => {
    const home = script(`
      01:00 start
      01:05 note --sev 1 "db down"
      01:06 note --sev 2 meh
    `);
    expect(JSON.parse(run(home, "02:00", "urgent", "--json")[1])).toEqual([
      { shift: "shift-20261223-0100", at: at("01:05"), text: "db down" },
    ]);
    expect(run(freshHome(), "02:00", "urgent", "--json")).toEqual([0, "[]\n", ""]);
  });
});
