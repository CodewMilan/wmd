import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-165 streak --json agrees with the text forms", () => {
  const home = script(`
    2026-12-17T01:00:00.000Z start
    2026-12-17T02:00:00.000Z end
    2026-12-18T01:00:00.000Z start
    2026-12-18T02:00:00.000Z end
    2026-12-19T01:00:00.000Z start
    2026-12-19T02:00:00.000Z end
    2026-12-22T01:00:00.000Z start
    2026-12-22T02:00:00.000Z end
    01:00 start
  `);
  const days = (args: string[]): number => Number(/(\d+) day/.exec(run(home, "03:00", "streak", ...args)[1])?.[1]);
  expect(run(home, "03:00", "streak", "--json")).toEqual([
    0,
    `${JSON.stringify({ current: days([]), best: days(["--best"]) })}\n`,
    "",
  ]);
  expect(days([])).toBe(2);
  expect(days(["--best"])).toBe(3);
});
