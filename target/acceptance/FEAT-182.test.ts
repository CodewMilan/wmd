import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-182 incidents --closed", () => {
  it("lists closed incidents from every shift", () => {
    const home = script(`
      10:00 start
      10:05 incident open "still burning"
      10:10 incident open "put out"
      10:40 incident close 2
    `);
    expect(run(home, "11:00", "incidents", "--closed")).toEqual([
      0,
      "shift-20261223-1000  #2 closed 10:10-10:40 (0h 30m) · put out\n",
      "",
    ]);
  });

  it("says when nothing is closed", () => {
    expect(run(script("10:00 start"), "11:00", "incidents", "--closed")).toEqual([0, "no closed incidents\n", ""]);
  });
});
