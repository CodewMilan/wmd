import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

function twoNotes(): string {
  const home = freshHome();
  nk(home, at("17:00"), "start");
  nk(home, at("17:10"), "note", "deployed api");
  nk(home, at("17:20"), "note", "paged");
  return home;
}

describe("FEAT-040 nightkit pin", () => {
  it("needs an open shift", () => {
    const result = nk(freshHome(), at("17:00"), "pin", "1");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no open shift\n");
  });

  it("marks a note as pinned", () => {
    const home = twoNotes();
    expect(nk(home, at("17:30"), "pin", "2").out).toBe("pinned (2)\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      notes: [{ text: "deployed api" }, { text: "paged", pinned: true }],
    });
    const first = (readShiftFile(home, "shift-20261223-1700") as { notes: object[] }).notes[0];
    expect(first).not.toHaveProperty("pinned");
  });

  it("rejects a bad or missing note number", () => {
    for (const n of ["0", "3", "x"]) {
      const result = nk(twoNotes(), at("17:30"), "pin", n);
      expect(result.code).toBe(2);
      expect(result.err).toBe(`no note ${n}\n`);
    }
    const missing = nk(twoNotes(), at("17:30"), "pin");
    expect(missing.code).toBe(2);
    expect(missing.err).toBe("note number required\n");
  });
});
