import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

function pinnedShift(): string {
  const home = freshHome();
  nk(home, at("17:00"), "start");
  nk(home, at("17:10"), "note", "--tag", "deploy", "deployed api");
  nk(home, at("17:20"), "note", "coffee");
  nk(home, at("17:30"), "pin", "1");
  return home;
}

describe("FEAT-042 pinned notes in the report", () => {
  it("marks pinned notes in the markdown report", () => {
    const out = nk(pinnedShift(), at("18:00"), "report").out;
    expect(out).toContain("- 17:10 [pinned] deployed api #deploy\n");
    expect(out).toContain("- 17:20 coffee\n");
  });

  it("keeps the pinned flag in the JSON report", () => {
    const parsed = JSON.parse(nk(pinnedShift(), at("18:00"), "report", "--json").out) as { notes: object[] };
    expect(parsed.notes).toEqual([
      { at: at("17:10"), text: "deployed api", tags: ["deploy"], pinned: true },
      { at: at("17:20"), text: "coffee", tags: [] },
    ]);
  });
});
