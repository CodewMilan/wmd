import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

function twoNotes(): string {
  const home = freshHome();
  nk(home, at("17:00"), "start");
  nk(home, at("17:10"), "note", "--tag", "deploy", "deployd", "api");
  nk(home, at("17:20"), "note", "paged");
  return home;
}

describe("FEAT-026 nightkit edit", () => {
  it("needs an open shift", () => {
    const result = nk(freshHome(), at("17:00"), "edit", "1", "text");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no open shift\n");
  });

  it("replaces a note's text and keeps its time and tags", () => {
    const home = twoNotes();
    expect(nk(home, at("17:30"), "edit", "1", "deployed", "api").out).toBe("edited (1): deployed api\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      notes: [
        { at: at("17:10"), text: "deployed api", tags: ["deploy"] },
        { at: at("17:20"), text: "paged", tags: [] },
      ],
    });
  });

  it("rejects a bad or missing note number", () => {
    for (const n of ["0", "3", "x"]) {
      const result = nk(twoNotes(), at("17:30"), "edit", n, "text");
      expect(result.code).toBe(2);
      expect(result.err).toBe(`no note ${n}\n`);
    }
    const missing = nk(twoNotes(), at("17:30"), "edit");
    expect(missing.code).toBe(2);
    expect(missing.err).toBe("note number required\n");
  });

  it("requires the new text", () => {
    const result = nk(twoNotes(), at("17:30"), "edit", "1");
    expect(result.code).toBe(2);
    expect(result.err).toBe("note text required\n");
  });
});
