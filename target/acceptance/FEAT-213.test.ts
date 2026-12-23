import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-213 today --tag keeps today's notes with the tag", () => {
  const home = script(`
    07:00 start
    07:10 note --tag deploy "rolled v2"
    07:20 note coffee
    07:30 note --tag DEPLOY "rolled v3"
  `);
  expect(run(home, "08:00", "today", "--tag", "deploy")).toEqual([0, "07:10  rolled v2\n07:30  rolled v3\n", ""]);
  expect(run(home, "08:00", "today", "--tag", "none")).toEqual([0, "no notes today\n", ""]);
});
