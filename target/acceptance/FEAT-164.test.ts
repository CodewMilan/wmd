import { describe, expect, it } from "vitest";
import { at, freshHome, run, script } from "./helpers.ts";

describe("FEAT-164 now --json", () => {
  it("prints the current time and the open shift id", () => {
    expect(run(freshHome(), "09:30", "now", "--json")).toEqual([0, `{"iso":"${at("09:30")}","open":null}\n`, ""]);
    expect(JSON.parse(run(script("09:00 start"), "09:30", "now", "--json")[1])).toEqual({
      iso: at("09:30"),
      open: "shift-20261223-0900",
    });
  });
});
