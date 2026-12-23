import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-015 nightkit list", () => {
  it("says when there are no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "list");
    expect(result.code).toBe(0);
    expect(result.out).toBe("no shifts yet\n");
  });

  it("lists shifts oldest first with note counts and state", () => {
    const home = freshHome();
    nk(home, at("13:00"), "start");
    nk(home, at("13:30"), "note", "one");
    nk(home, at("13:40"), "note", "two");
    nk(home, at("14:00"), "end");
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "three");
    expect(nk(home, at("18:00"), "list").out).toBe(
      "shift-20261223-1300  2 notes  ended\nshift-20261223-1700  1 note  open\n",
    );
  });
});
