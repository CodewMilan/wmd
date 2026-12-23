import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

function threeNotes(): string {
  const home = freshHome();
  nk(home, at("17:00"), "start");
  nk(home, at("17:10"), "note", "one");
  nk(home, at("17:20"), "note", "two");
  nk(home, at("17:30"), "note", "three");
  return home;
}

describe("FEAT-027 nightkit rm", () => {
  it("needs an open shift", () => {
    const result = nk(freshHome(), at("17:00"), "rm", "1");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no open shift\n");
  });

  it("removes a note by its number", () => {
    const home = threeNotes();
    expect(nk(home, at("17:40"), "rm", "2").out).toBe("removed: two\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      notes: [
        { at: at("17:10"), text: "one" },
        { at: at("17:30"), text: "three" },
      ],
    });
  });

  it("rejects a bad or missing note number", () => {
    for (const n of ["0", "4", "two"]) {
      const result = nk(threeNotes(), at("17:40"), "rm", n);
      expect(result.code).toBe(2);
      expect(result.err).toBe(`no note ${n}\n`);
    }
    const missing = nk(threeNotes(), at("17:40"), "rm");
    expect(missing.code).toBe(2);
    expect(missing.err).toBe("note number required\n");
  });
});
