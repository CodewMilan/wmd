import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-228 daily --last keeps only the last N days", () => {
  const home = script(`
    2026-12-20T01:00:00.000Z start
    2026-12-20T02:00:00.000Z end
    2026-12-21T01:00:00.000Z start
    2026-12-21T02:00:00.000Z end
    01:00 start
    01:30 end
  `);
  const out = run(home, "02:00", "daily", "--last", "2")[1];
  expect(out).toBe("2026-12-21  1 shift  0 notes  1h 00m\n2026-12-23  1 shift  0 notes  0h 30m\n");
  expect(run(freshHome(), "02:00", "daily", "--last", "x")[0]).toBe(2);
});
