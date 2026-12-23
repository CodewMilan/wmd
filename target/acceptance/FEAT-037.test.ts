import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-037 nightkit daily", () => {
  it("says when there are no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "daily");
    expect(result.code).toBe(0);
    expect(result.out).toBe("no shifts yet\n");
  });

  it("totals shifts, notes and time per UTC start date, oldest first", () => {
    const home = freshHome();
    nk(home, "2026-12-22T22:00:00.000Z", "start");
    nk(home, "2026-12-22T22:30:00.000Z", "note", "late one");
    nk(home, "2026-12-22T23:30:00.000Z", "end");
    nk(home, at("10:00"), "start");
    nk(home, at("10:15"), "note", "morning");
    nk(home, at("11:00"), "end");
    nk(home, at("17:00"), "start");
    expect(nk(home, at("18:00"), "daily").out).toBe(
      "2026-12-22  1 shift  1 note  1h 30m\n2026-12-23  2 shifts  1 note  2h 00m\n",
    );
  });
});
