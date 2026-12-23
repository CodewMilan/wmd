import { describe, expect, it } from "vitest";
import { at, run, seed } from "./helpers.ts";

describe("FEAT-059 handoff in the report", () => {
  const home = seed([
    ["17:00", "start"],
    ["17:10", "note", "deployed api"],
    ["23:30", "handoff", "Sam"],
  ]);

  it("adds a Handed to line after Ended in the markdown report", () => {
    expect(run(home, "23:45", "report")[1]).toContain(
      "Ended: 2026-12-23T23:30:00.000Z\nHanded to: Sam\nDuration: 6h 30m\n",
    );
  });

  it("includes handoffTo in the JSON report", () => {
    expect(JSON.parse(run(home, "23:45", "report", "--json")[1])).toMatchObject({
      id: "shift-20261223-1700",
      endedAt: at("23:30"),
      minutes: 390,
      handoffTo: "Sam",
    });
  });
});
