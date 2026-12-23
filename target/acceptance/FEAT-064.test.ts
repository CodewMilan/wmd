import { describe, expect, it } from "vitest";
import { at, run, seed } from "./helpers.ts";

describe("FEAT-064 incidents in the report", () => {
  const home = seed([
    ["17:00", "start"],
    ["17:05", "note", "paged"],
    ["17:10", "incident", "open", "db down"],
    ["17:35", "incident", "close", "1"],
    ["17:40", "incident", "open", "cert expired"],
  ]);

  it("appends an Incidents section after the notes", () => {
    const out = run(home, "18:00", "report")[1];
    expect(out.slice(out.indexOf("- 17:05"))).toBe(
      "- 17:05 paged\n\n## Incidents\n- 17:10-17:35 db down (0h 25m)\n- 17:40-open cert expired\n",
    );
  });

  it("includes incidents in the JSON report", () => {
    expect(JSON.parse(run(home, "18:00", "report", "--json")[1]).incidents).toEqual([
      { title: "db down", openedAt: at("17:10"), closedAt: at("17:35") },
      { title: "cert expired", openedAt: at("17:40"), closedAt: null },
    ]);
  });
});
