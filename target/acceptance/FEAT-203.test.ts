import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-203 gaps --all shows the longest quiet stretch of every shift", () => {
  const home = script(`
    02:00 start
    02:10 note a
    03:00 end
    04:00 start
    04:05 note b
  `);
  expect(run(home, "04:30", "gaps", "--all")).toEqual([
    0,
    "shift-20261223-0200  0h 50m (02:10-03:00)\nshift-20261223-0400  0h 25m (04:05-04:30)\n",
    "",
  ]);
  expect(run(freshHome(), "04:30", "gaps", "--all")).toEqual([1, "", "no shifts yet\n"]);
});
