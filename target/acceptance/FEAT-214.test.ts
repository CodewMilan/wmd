import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-214 urgent --count counts sev 1 notes", () => {
  const home = script(`
    09:00 start
    09:01 note --sev 1 fire
    09:02 note --sev 1 smoke
    09:03 note --sev 3 dust
  `);
  expect(run(home, "10:00", "urgent", "--count")).toEqual([0, "2 urgent notes\n", ""]);
  expect(run(freshHome(), "10:00", "urgent", "--count")).toEqual([0, "0 urgent notes\n", ""]);
});
