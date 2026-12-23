import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-225 report --no-checklist leaves out the checklist section", () => {
  const home = script(`
    12:00 start
    12:01 checklist add "hidden task"
  `);
  expect(run(home, "13:00", "report", "--no-checklist")[1]).not.toContain("Checklist");
  expect(run(home, "13:00", "report")[1]).toContain("## Checklist");
});
