import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-199 today --count counts today's notes", () => {
  const home = script(`
    2026-12-22T22:00:00.000Z start
    2026-12-22T22:30:00.000Z note before
    00:05 note after
  `);
  expect(run(home, "01:00", "today", "--count")).toEqual([0, "1 note today\n", ""]);
  expect(run(home, "2026-12-28T01:00:00.000Z", "today", "--count")).toEqual([0, "0 notes today\n", ""]);
});
