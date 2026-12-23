import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-039 nightkit gaps", () => {
  it("fails when there are no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "gaps");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no shifts yet\n");
  });

  it("finds the longest quiet stretch in an open shift, counting up to now", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "one");
    nk(home, at("18:30"), "note", "two");
    expect(nk(home, at("18:45"), "gaps").out).toBe("longest quiet stretch: 1h 20m (17:10-18:30)\n");
    expect(nk(home, at("21:00"), "gaps").out).toBe("longest quiet stretch: 2h 30m (18:30-21:00)\n");
  });

  it("uses the end time for an ended shift and handles no notes", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:45"), "end");
    expect(nk(home, at("23:00"), "gaps").out).toBe("longest quiet stretch: 0h 45m (17:00-17:45)\n");
  });

  it("picks the earliest stretch on a tie", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:30"), "note", "one");
    nk(home, at("18:00"), "end");
    expect(nk(home, at("19:00"), "gaps").out).toBe("longest quiet stretch: 0h 30m (17:00-17:30)\n");
  });
});
