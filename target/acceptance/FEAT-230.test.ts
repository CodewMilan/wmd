import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-230 incidents --latest prints only the newest incident of the latest shift", () => {
  const home = script(`
    14:00 start
    14:05 incident open older
    14:15 incident open newer
  `);
  expect(run(home, "15:00", "incidents", "--latest")).toEqual([0, "#2 open since 14:15 · newer\n", ""]);
  expect(run(script("14:00 start"), "15:00", "incidents", "--latest")).toEqual([0, "no incidents\n", ""]);
});
