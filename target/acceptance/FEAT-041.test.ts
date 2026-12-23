import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-041 nightkit unpin", () => {
  it("removes the pinned mark entirely", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "deployed api");
    nk(home, at("17:20"), "pin", "1");
    expect(nk(home, at("17:30"), "unpin", "1").out).toBe("unpinned (1)\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      notes: [{ at: at("17:10"), text: "deployed api", tags: [] }],
    });
    const note = (readShiftFile(home, "shift-20261223-1700") as { notes: object[] }).notes[0];
    expect(note).toEqual({ at: at("17:10"), text: "deployed api", tags: [] });
  });

  it("is fine on a note that is not pinned", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "deployed api");
    expect(nk(home, at("17:30"), "unpin", "1").out).toBe("unpinned (1)\n");
  });

  it("shares pin's errors", () => {
    expect(nk(freshHome(), at("17:00"), "unpin", "1").err).toBe("no open shift\n");
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const bad = nk(home, at("17:10"), "unpin", "1");
    expect(bad.code).toBe(2);
    expect(bad.err).toBe("no note 1\n");
    expect(nk(home, at("17:10"), "unpin").err).toBe("note number required\n");
  });
});
