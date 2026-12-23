import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-043 nightkit pins", () => {
  it("says when nothing is pinned", () => {
    const home = script(`
      17:00 start
      17:10 note plain
    `);
    expect(run(home, "18:00", "pins")).toEqual([0, "no pinned notes\n", ""]);
  });

  it("lists pinned notes across shifts, oldest first", () => {
    const home = script(`
      13:00 start
      13:10 note "db failover"
      13:20 note coffee
      13:30 pin 1
      14:00 end
      17:00 start
      17:10 note "cert expires friday"
      17:15 pin 1
    `);
    expect(run(home, "18:00", "pins")[1]).toBe(
      "shift-20261223-1300  13:10  db failover\nshift-20261223-1700  17:10  cert expires friday\n",
    );
  });
});
