import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-120 list --ended", () => {
  it("shows only ended shifts", () => {
    const home = script(`
      09:00 start
      09:05 note warmup
      10:00 end
      11:00 start
    `);
    expect(run(home, "12:00", "list", "--ended")).toEqual([0, "shift-20261223-0900  1 note  ended\n", ""]);
  });

  it("says when nothing has ended", () => {
    expect(run(script("09:00 start"), "12:00", "list", "--ended")).toEqual([0, "no ended shifts\n", ""]);
  });
});
