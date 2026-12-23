import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

const dayShift = (date: string) => [
  [`${date}T08:00:00.000Z`, "start"],
  [`${date}T09:00:00.000Z`, "end"],
];

describe("FEAT-117 streak --best", () => {
  it("finds the longest run of consecutive days, not just the current one", () => {
    const days = ["2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-20", "2026-12-21"];
    const home = seed(days.flatMap(dayShift));
    expect(run(home, "2026-12-23T10:00:00.000Z", "streak", "--best")).toEqual([0, "best streak: 4 days\n", ""]);
  });

  it("uses the singular and handles no shifts", () => {
    expect(run(seed(dayShift("2026-12-01")), "17:00", "streak", "--best")).toEqual([0, "best streak: 1 day\n", ""]);
    expect(run(freshHome(), "17:00", "streak", "--best")).toEqual([0, "best streak: 0 days\n", ""]);
  });
});
