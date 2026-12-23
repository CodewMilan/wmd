import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-136 incidents --open", () => {
  it("lists open incidents from every shift", () => {
    const home = script(`
      02:00 start
      02:10 incident open "left open"
      02:20 incident open fixed
      02:30 incident close 2
      03:00 end
      04:00 start
      04:10 incident open "fresh one"
    `);
    expect(run(home, "05:00", "incidents", "--open")).toEqual([
      0,
      "shift-20261223-0200  #1 open since 02:10 · left open\nshift-20261223-0400  #1 open since 04:10 · fresh one\n",
      "",
    ]);
  });

  it("says when nothing is open", () => {
    expect(run(script("04:00 start"), "05:00", "incidents", "--open")).toEqual([0, "no open incidents\n", ""]);
  });
});
