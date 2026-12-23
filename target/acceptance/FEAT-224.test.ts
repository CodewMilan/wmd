import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-224 report --no-incidents leaves out the incidents section", () => {
  const home = script(`
    10:00 start
    10:05 note fine
    10:10 incident open "hidden one"
  `);
  const out = run(home, "11:00", "report", "--no-incidents")[1];
  expect(out).toContain("- 10:05 fine\n");
  expect(out).not.toContain("Incidents");
  expect(run(home, "11:00", "report")[1]).toContain("## Incidents");
});
