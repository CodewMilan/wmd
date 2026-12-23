import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-012 nightkit report --json", () => {
  it("prints the latest shift as one JSON line", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "deployed api");
    const result = nk(home, at("19:05"), "report", "--json");
    expect(result.code).toBe(0);
    expect(result.out.endsWith("\n")).toBe(true);
    expect(result.out.trim().includes("\n")).toBe(false);
    expect(JSON.parse(result.out)).toEqual({
      id: "shift-20261223-1700",
      startedAt: at("17:00"),
      endedAt: null,
      minutes: 125,
      notes: [{ at: at("17:10"), text: "deployed api", tags: [] }],
    });
  });

  it("fails the same way as the markdown report when empty", () => {
    const result = nk(freshHome(), at("17:00"), "report", "--json");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no shifts yet\n");
  });
});
