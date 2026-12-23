import { describe, expect, it } from "vitest";
import { at, freshHome, nk, writeRawShiftFile } from "./helpers.ts";

describe("FEAT-052 nightkit doctor", () => {
  it("reports a healthy empty home", () => {
    const home = freshHome();
    const result = nk(home, at("17:00"), "doctor");
    expect(result.code).toBe(0);
    expect(result.out).toBe(`home: ${home}\nshifts: 0\nopen: 0\ncorrupt: 0\nok\n`);
  });

  it("reports a healthy home with shifts", () => {
    const home = freshHome();
    nk(home, at("13:00"), "start");
    nk(home, at("14:00"), "end");
    nk(home, at("17:00"), "start");
    const result = nk(home, at("18:00"), "doctor");
    expect(result.code).toBe(0);
    expect(result.out).toBe(`home: ${home}\nshifts: 2\nopen: 1\ncorrupt: 0\nok\n`);
  });

  it("flags corrupt files", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    writeRawShiftFile(home, "broken.json", "{ nope");
    const result = nk(home, at("18:00"), "doctor");
    expect(result.code).toBe(1);
    expect(result.out).toBe(`home: ${home}\nshifts: 1\nopen: 1\ncorrupt: 1\nproblems found\n`);
  });

  it("flags more than one open shift", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    writeRawShiftFile(
      home,
      "shift-20261223-1800.json",
      `${JSON.stringify({ id: "shift-20261223-1800", startedAt: at("18:00"), endedAt: null, notes: [] }, null, 2)}\n`,
    );
    const result = nk(home, at("19:00"), "doctor");
    expect(result.code).toBe(1);
    expect(result.out).toBe(`home: ${home}\nshifts: 2\nopen: 2\ncorrupt: 0\nproblems found\n`);
  });
});
