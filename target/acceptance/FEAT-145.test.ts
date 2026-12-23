import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-145 handoffs --json", () => {
  it("prints handoffs as JSON, oldest first", () => {
    const home = script(`
      02:00 start
      03:00 handoff "Lin Ho"
      04:00 start
      05:00 end
    `);
    expect(run(home, "06:00", "handoffs", "--json")).toEqual([0, '[{"id":"shift-20261223-0200","to":"Lin Ho"}]\n', ""]);
    expect(run(freshHome(), "06:00", "handoffs", "--json")).toEqual([0, "[]\n", ""]);
  });
});
