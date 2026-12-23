import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-038 nightkit timeline", () => {
  it("fails when there are no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "timeline");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no shifts yet\n");
  });

  it("says when the latest shift has no notes", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    expect(nk(home, at("18:00"), "timeline").out).toBe("no notes\n");
  });

  it("shows each note with the time since the previous entry", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "deployed api");
    nk(home, at("18:30"), "note", "paged");
    nk(home, at("18:35"), "note", "fixed");
    expect(nk(home, at("19:00"), "timeline").out).toBe(
      "17:10  +0h 10m  deployed api\n18:30  +1h 20m  paged\n18:35  +0h 05m  fixed\n",
    );
  });
});
