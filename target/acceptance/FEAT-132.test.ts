import { describe, expect, it } from "vitest";
import { at, freshHome, rawShift, run } from "./helpers.ts";

describe("FEAT-132 nightkit overlaps", () => {
  it("lists pairs of shifts whose time ranges overlap", () => {
    const home = freshHome();
    rawShift(home, { id: "shift-20261223-0100", startedAt: at("01:00"), endedAt: at("03:00") });
    rawShift(home, { id: "shift-20261223-0200", startedAt: at("02:00"), endedAt: at("02:30") });
    rawShift(home, { id: "shift-20261223-0300", startedAt: at("03:00"), endedAt: at("04:00") });
    rawShift(home, { id: "shift-20261223-0350", startedAt: at("03:50"), endedAt: null });
    expect(run(home, "05:00", "overlaps")).toEqual([
      0,
      "shift-20261223-0100 overlaps shift-20261223-0200\nshift-20261223-0300 overlaps shift-20261223-0350\n",
      "",
    ]);
  });

  it("says when nothing overlaps", () => {
    const home = freshHome();
    rawShift(home, { id: "shift-20261223-0100", startedAt: at("01:00"), endedAt: at("02:00") });
    rawShift(home, { id: "shift-20261223-0200", startedAt: at("02:00"), endedAt: null });
    expect(run(home, "05:00", "overlaps")).toEqual([0, "no overlaps\n", ""]);
  });
});
