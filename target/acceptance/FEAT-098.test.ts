import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-098 nightkit mentions", () => {
  const home = seed([
    ["17:00", "start"],
    ["17:05", "note", "asked @Sam about the db"],
    ["17:10", "note", "@ana and @sam paired on it"],
    ["17:15", "note", "email sam@example.com is not a mention"],
  ]);

  it("counts @mentions, most first, then by name", () => {
    expect(run(home, "18:00", "mentions")).toEqual([0, "@sam  2\n@ana  1\n", ""]);
  });

  it("lists notes that mention someone, with or without the @", () => {
    const expected = "shift-20261223-1700  17:05  asked @Sam about the db\nshift-20261223-1700  17:10  @ana and @sam paired on it\n";
    expect(run(home, "18:00", "mentions", "sam")).toEqual([0, expected, ""]);
    expect(run(home, "18:00", "mentions", "@SAM")).toEqual([0, expected, ""]);
  });

  it("says when there are none", () => {
    expect(run(home, "18:00", "mentions", "lee")).toEqual([0, "no mentions\n", ""]);
    expect(run(seed([["17:00", "start"]]), "18:00", "mentions")).toEqual([0, "no mentions\n", ""]);
  });
});
