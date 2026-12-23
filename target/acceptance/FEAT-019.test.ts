import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-019 nightkit stats", () => {
  it("prints zeros with no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "stats");
    expect(result.code).toBe(0);
    expect(result.out).toBe("shifts: 0\nnotes: 0\nopen: 0\n");
  });

  it("totals shifts and notes and names the longest shift", () => {
    const home = freshHome();
    nk(home, at("10:00"), "start");
    nk(home, at("10:30"), "note", "one");
    nk(home, at("11:00"), "end");
    nk(home, at("12:00"), "start");
    nk(home, at("12:10"), "note", "two");
    nk(home, at("12:20"), "note", "three");
    nk(home, at("18:30"), "end");
    nk(home, at("20:00"), "start");
    expect(nk(home, at("21:00"), "stats").out).toBe(
      "shifts: 3\nnotes: 3\nopen: 1\nlongest: shift-20261223-1200 (6h 30m)\n",
    );
  });
});
