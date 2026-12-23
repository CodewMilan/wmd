import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-183 incidents --count summarises the latest shift", () => {
  const home = script(`
    15:00 start
    15:01 incident open a
    15:02 incident open b
    15:03 incident open c
    15:10 incident close 1
    15:20 incident close 3
  `);
  expect(run(home, "16:00", "incidents", "--count")).toEqual([0, "1 open, 2 closed\n", ""]);
  expect(run(freshHome(), "16:00", "incidents", "--count")).toEqual([1, "", "no shifts yet\n"]);
});
