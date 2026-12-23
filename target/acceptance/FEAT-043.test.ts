import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-043 nightkit pins", () => {
  it("says when nothing is pinned", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "plain");
    const result = nk(home, at("18:00"), "pins");
    expect(result.code).toBe(0);
    expect(result.out).toBe("no pinned notes\n");
  });

  it("lists pinned notes across shifts, oldest first", () => {
    const home = freshHome();
    nk(home, at("13:00"), "start");
    nk(home, at("13:10"), "note", "db failover");
    nk(home, at("13:20"), "note", "coffee");
    nk(home, at("13:30"), "pin", "1");
    nk(home, at("14:00"), "end");
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "cert expires friday");
    nk(home, at("17:15"), "pin", "1");
    expect(nk(home, at("18:00"), "pins").out).toBe(
      "shift-20261223-1300  13:10  db failover\nshift-20261223-1700  17:10  cert expires friday\n",
    );
  });
});
