import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-094 checklist in the report", () => {
  const home = seed([
    ["17:00", "start"],
    ["17:05", "note", "paged"],
    ["17:06", "checklist", "add", "rotate certs"],
    ["17:07", "checklist", "add", "page db team"],
    ["17:08", "checklist", "done", "1"],
    ["17:10", "incident", "open", "db down"],
  ]);

  it("adds a Checklist section after the notes and before Incidents", () => {
    const out = run(home, "18:00", "report")[1];
    expect(out.slice(out.indexOf("- 17:05"))).toBe(
      "- 17:05 paged\n\n## Checklist\n- [x] rotate certs\n- [ ] page db team\n\n## Incidents\n- 17:10-open db down\n",
    );
  });

  it("includes the checklist in the JSON report", () => {
    expect(JSON.parse(run(home, "18:00", "report", "--json")[1]).checklist).toEqual([
      { text: "rotate certs", done: true },
      { text: "page db team", done: false },
    ]);
  });
});
