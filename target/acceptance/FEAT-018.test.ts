import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-018 report --since", () => {
  it("keeps notes at or after the timestamp", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "early");
    nk(home, at("18:00"), "note", "on time");
    nk(home, at("18:30"), "note", "late");
    const out = nk(home, at("19:00"), "report", "--since", at("18:00")).out;
    expect(out).toContain("Notes: 2\n");
    expect(out).toContain("- 18:00 on time\n");
    expect(out).toContain("- 18:30 late\n");
    expect(out).not.toContain("early");
  });

  it("rejects a value that is not a timestamp", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("19:00"), "report", "--since", "yesterday");
    expect(result.code).toBe(2);
    expect(result.err).toBe("invalid --since value\n");
  });
});
