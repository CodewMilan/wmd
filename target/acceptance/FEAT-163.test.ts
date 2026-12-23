import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-163 weekly --json groups shifts by ISO week", () => {
  const home = script(`
    2026-12-14T10:00:00.000Z start
    2026-12-14T10:45:00.000Z end
    2026-12-21T08:00:00.000Z start
    2026-12-21T08:15:00.000Z note monday
    2026-12-21T09:00:00.000Z end
    06:00 start
    06:30 end
  `);
  const rows = JSON.parse(run(home, "07:00", "weekly", "--json")[1]) as unknown[];
  expect(rows).toEqual([
    { week: "2026-W51", shifts: 1, notes: 0, minutes: 45 },
    { week: "2026-W52", shifts: 2, notes: 1, minutes: 90 },
  ]);
});
