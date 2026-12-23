import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-007 nightkit note", () => {
  it("needs an open shift", () => {
    const result = nk(freshHome(), at("17:00"), "note", "hello");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no open shift\n");
  });

  it("appends notes and reports the count", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    expect(nk(home, at("17:10"), "note", "deployed", "api").out).toBe("noted (1)\n");
    expect(nk(home, at("18:45"), "note", "rolled back db").out).toBe("noted (2)\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toEqual({
      id: "shift-20261223-1700",
      startedAt: at("17:00"),
      endedAt: null,
      notes: [
        { at: at("17:10"), text: "deployed api", tags: [] },
        { at: at("18:45"), text: "rolled back db", tags: [] },
      ],
    });
  });

  it("rejects an empty note", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("17:10"), "note");
    expect(result.code).toBe(2);
    expect(result.err).toBe("note text required\n");
  });
});
