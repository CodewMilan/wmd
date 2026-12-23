import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-185 checklist --count shows done over total", () => {
  const home = script(`
    19:00 start
    19:01 checklist add "rotate keys"
    19:02 checklist add "check backups"
    19:03 checklist add "update docs"
    19:04 checklist done 2
  `);
  expect(run(home, "19:30", "checklist", "--count")).toEqual([0, "1/3 done\n", ""]);
  expect(run(script("19:00 start"), "19:30", "checklist", "--count")).toEqual([0, "0/0 done\n", ""]);
  expect(run(freshHome(), "19:30", "checklist", "--count")).toEqual([1, "", "no shifts yet\n"]);
});
