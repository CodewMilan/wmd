import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

function shiftOn(home: string, date: string): void {
  nk(home, `${date}T10:00:00.000Z`, "start");
  nk(home, `${date}T11:00:00.000Z`, "end");
}

describe("FEAT-053 nightkit streak", () => {
  it("is zero with no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "streak");
    expect(result.code).toBe(0);
    expect(result.out).toBe("streak: 0 days\n");
  });

  it("counts consecutive UTC days ending today", () => {
    const home = freshHome();
    for (const date of ["2026-12-21", "2026-12-22", "2026-12-23"]) shiftOn(home, date);
    expect(nk(home, at("17:00"), "streak").out).toBe("streak: 3 days\n");
  });

  it("stops at the first missing day", () => {
    const home = freshHome();
    for (const date of ["2026-12-20", "2026-12-22", "2026-12-23"]) shiftOn(home, date);
    expect(nk(home, at("17:00"), "streak").out).toBe("streak: 2 days\n");
  });

  it("uses the singular for one day, and is zero when today has no shift", () => {
    const home = freshHome();
    shiftOn(home, "2026-12-23");
    expect(nk(home, at("17:00"), "streak").out).toBe("streak: 1 day\n");
    expect(nk(home, "2026-12-24T09:00:00.000Z", "streak").out).toBe("streak: 0 days\n");
  });
});
