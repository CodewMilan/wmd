import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

function taggedShifts(): string {
  const home = freshHome();
  nk(home, at("13:00"), "start");
  nk(home, at("13:10"), "note", "--tag", "db", "--tag", "deploy", "one");
  nk(home, at("14:00"), "end");
  nk(home, at("17:00"), "start");
  nk(home, at("17:10"), "note", "--tag", "deploy", "--tag", "release", "two");
  nk(home, at("17:20"), "note", "--tag", "api", "three");
  return home;
}

describe("FEAT-047 nightkit rename-tag", () => {
  it("renames a tag everywhere, lowercased and without duplicates", () => {
    const home = taggedShifts();
    expect(nk(home, at("18:00"), "rename-tag", "Deploy", "RELEASE").out).toBe("renamed in 2 notes\n");
    expect(readShiftFile(home, "shift-20261223-1300")).toMatchObject({ notes: [{ tags: ["db", "release"] }] });
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      notes: [{ tags: ["release"] }, { tags: ["api"] }],
    });
  });

  it("reports zero when the tag is unused", () => {
    expect(nk(taggedShifts(), at("18:00"), "rename-tag", "pager", "oncall").out).toBe("renamed in 0 notes\n");
  });

  it("requires both tags", () => {
    for (const args of [[], ["deploy"]]) {
      const result = nk(taggedShifts(), at("18:00"), "rename-tag", ...args);
      expect(result.code).toBe(2);
      expect(result.err).toBe("usage: nightkit rename-tag <old> <new>\n");
    }
  });
});
