import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-010 nightkit status --json", () => {
  it("reports no open shift as JSON", () => {
    const result = nk(freshHome(), at("17:00"), "status", "--json");
    expect(result.code).toBe(0);
    expect(result.out).toBe('{"open":false}\n');
  });

  it("reports the open shift as one JSON line", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "deployed api");
    const result = nk(home, at("19:05"), "status", "--json");
    expect(result.out).toBe('{"open":true,"id":"shift-20261223-1700","notes":1,"minutes":125}\n');
  });
});
