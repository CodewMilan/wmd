import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-229 export --csv --notes-only drops the header row", () => {
  const home = script(`
    05:00 start
    05:10 note hello
  `);
  const full = run(home, "06:00", "export", "--csv")[1].split("\n");
  expect(run(home, "06:00", "export", "--csv", "--notes-only")[1]).toBe(`${full.slice(1).join("\n")}`);
  expect(full.length).toBeGreaterThan(1);
});
