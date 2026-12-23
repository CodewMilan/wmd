import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-017 nightkit undo", () => {
  it("needs an open shift", () => {
    const result = nk(freshHome(), at("17:00"), "undo");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no open shift\n");
  });

  it("refuses when the open shift has no notes", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("17:05"), "undo");
    expect(result.code).toBe(1);
    expect(result.err).toBe("nothing to undo\n");
  });

  it("removes the last note", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "deployed api");
    nk(home, at("17:20"), "note", "typo note");
    const result = nk(home, at("17:21"), "undo");
    expect(result.code).toBe(0);
    expect(result.out).toBe("removed: typo note\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      notes: [{ at: at("17:10"), text: "deployed api", tags: [] }],
    });
  });
});
