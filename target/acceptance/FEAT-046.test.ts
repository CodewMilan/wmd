import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-046 nightkit archived", () => {
  it("says when the archive is empty", () => {
    const result = nk(freshHome(), at("17:00"), "archived");
    expect(result.code).toBe(0);
    expect(result.out).toBe("no archived shifts\n");
  });

  it("lists archived shifts oldest first with note counts", () => {
    const home = freshHome();
    nk(home, at("10:00"), "start");
    nk(home, at("10:10"), "note", "a");
    nk(home, at("10:20"), "note", "b");
    nk(home, at("11:00"), "end");
    nk(home, at("12:00"), "start");
    nk(home, at("12:10"), "note", "c");
    nk(home, at("13:00"), "end");
    nk(home, at("14:00"), "archive", "shift-20261223-1200");
    nk(home, at("14:00"), "archive", "shift-20261223-1000");
    expect(nk(home, at("15:00"), "archived").out).toBe("shift-20261223-1000  2 notes\nshift-20261223-1200  1 note\n");
  });
});
