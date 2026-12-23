import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-221 tags --count counts distinct tags", () => {
  const home = script(`
    04:00 start
    04:01 note --tag db --tag net one
    04:02 note --tag db two
  `);
  expect(run(home, "05:00", "tags", "--count")).toEqual([0, "2 tags\n", ""]);
  expect(run(freshHome(), "05:00", "tags", "--count")).toEqual([0, "0 tags\n", ""]);
});
