import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-210 list --first and --last", () => {
  const home = script(`
    01:00 start
    01:30 end
    02:00 start
    02:30 end
    03:00 start
  `);

  it("prints only the oldest or newest shift", () => {
    expect(run(home, "04:00", "list", "--first")).toEqual([0, "shift-20261223-0100  0 notes  ended\n", ""]);
    expect(run(home, "04:00", "list", "--last")).toEqual([0, "shift-20261223-0300  0 notes  open\n", ""]);
  });

  it("keeps the empty message", () => {
    expect(run(freshHome(), "04:00", "list", "--last")).toEqual([0, "no shifts yet\n", ""]);
  });
});
