import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-011 nightkit report", () => {
  it("fails when there are no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "report");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no shifts yet\n");
  });

  it("prints a markdown report of the open shift", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "deployed api");
    nk(home, at("18:45"), "note", "rolled back db");
    expect(nk(home, at("19:05"), "report").out).toBe(
      [
        "# Shift shift-20261223-1700",
        "Started: 2026-12-23T17:00:00.000Z",
        "Ended: still open",
        "Duration: 2h 05m",
        "Notes: 2",
        "",
        "- 17:10 deployed api",
        "- 18:45 rolled back db",
        "",
      ].join("\n"),
    );
  });

  it("reports the latest shift, ended or not, and handles zero notes", () => {
    const home = freshHome();
    nk(home, at("13:00"), "start");
    nk(home, at("14:00"), "end");
    nk(home, at("17:00"), "start");
    nk(home, at("18:00"), "end");
    expect(nk(home, at("20:00"), "report").out).toBe(
      [
        "# Shift shift-20261223-1700",
        "Started: 2026-12-23T17:00:00.000Z",
        "Ended: 2026-12-23T18:00:00.000Z",
        "Duration: 1h 00m",
        "Notes: 0",
        "",
        "- no notes",
        "",
      ].join("\n"),
    );
  });
});
