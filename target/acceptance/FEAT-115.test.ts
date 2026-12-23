import { describe, expect, it } from "vitest";
import { at, run, seed } from "./helpers.ts";

describe("FEAT-115 pins --json", () => {
  it("prints pinned notes as one JSON line", () => {
    const home = seed([["17:00", "start"], ["17:10", "note", "keep me"], ["17:20", "note", "skip me"], ["17:30", "pin", "1"]]);
    const [code, out] = run(home, "18:00", "pins", "--json");
    expect(code).toBe(0);
    expect(out.trim().includes("\n")).toBe(false);
    expect(JSON.parse(out)).toEqual([{ shift: "shift-20261223-1700", at: at("17:10"), text: "keep me" }]);
  });

  it("prints an empty array when nothing is pinned", () => {
    expect(run(seed([["17:00", "start"]]), "18:00", "pins", "--json")).toEqual([0, "[]\n", ""]);
  });
});
