import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-129 report --until", () => {
  const home = script(`
    11:00 start
    11:15 note before
    11:45 note after
  `);

  it("keeps notes strictly before the timestamp", () => {
    const out = run(home, "12:00", "report", "--until", "2026-12-23T11:45:00.000Z")[1];
    expect(out).toContain("Notes: 1\n");
    expect(out).toContain("- 11:15 before\n");
    expect(out).not.toContain("after");
  });

  it("rejects a missing or invalid timestamp", () => {
    expect(run(home, "12:00", "report", "--until", "soon")).toEqual([2, "", "invalid --until value\n"]);
    expect(run(home, "12:00", "report", "--until")).toEqual([2, "", "invalid --until value\n"]);
  });
});
