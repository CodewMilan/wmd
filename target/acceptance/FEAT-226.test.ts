import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-226 status --json includes the owner when there is one", () => {
  const home = script(`
    01:00 config set name "Kim"
    02:00 start
    02:10 note x
  `);
  expect(JSON.parse(run(home, "02:30", "status", "--json")[1])).toMatchObject({
    open: true,
    id: "shift-20261223-0200",
    notes: 1,
    minutes: 30,
    owner: "Kim",
  });
  expect(run(freshHome(), "02:30", "status", "--json")[1]).toBe('{"open":false}\n');
});
