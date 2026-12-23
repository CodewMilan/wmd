import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

function seeded(): string {
  const home = freshHome();
  nk(home, at("17:00"), "start");
  nk(home, at("17:10"), "note", "--tag", "deploy", "deployed api");
  nk(home, at("17:20"), "note", "coffee");
  nk(home, at("18:30"), "note", "--tag", "deploy", "--tag", "db", "migrated db");
  return home;
}

describe("FEAT-014 report --tag", () => {
  it("keeps only notes with the tag in the markdown report", () => {
    const out = nk(seeded(), at("19:00"), "report", "--tag", "deploy").out;
    expect(out).toContain("Notes: 2\n");
    expect(out).toContain("- 17:10 deployed api #deploy\n");
    expect(out).toContain("- 18:30 migrated db #deploy #db\n");
    expect(out).not.toContain("coffee");
  });

  it("matches tags case-insensitively and filters JSON too", () => {
    const parsed = JSON.parse(nk(seeded(), at("19:00"), "report", "--json", "--tag", "DB").out) as {
      notes: Array<{ text: string }>;
    };
    expect(parsed.notes.map((note) => note.text)).toEqual(["migrated db"]);
  });

  it("rejects --tag without a value", () => {
    const result = nk(seeded(), at("19:00"), "report", "--tag");
    expect(result.code).toBe(2);
    expect(result.err).toBe("tag value required\n");
  });
});
