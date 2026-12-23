import { describe, expect, it } from "vitest";
import { at, freshHome, run, seed } from "./helpers.ts";

describe("FEAT-069 list --json", () => {
  it("prints an empty array with no shifts", () => {
    expect(run(freshHome(), "17:00", "list", "--json")).toEqual([0, "[]\n", ""]);
  });

  it("prints one JSON line with a summary per shift", () => {
    const home = seed([["10:00", "start"], ["10:10", "note", "one"], ["11:00", "end"], ["12:00", "start"]]);
    const [code, out] = run(home, "13:00", "list", "--json");
    expect(code).toBe(0);
    expect(out.trim().includes("\n")).toBe(false);
    expect(JSON.parse(out)).toEqual([
      { id: "shift-20261223-1000", startedAt: at("10:00"), endedAt: at("11:00"), notes: 1, open: false },
      { id: "shift-20261223-1200", startedAt: at("12:00"), endedAt: null, notes: 0, open: true },
    ]);
  });
});
