import { expect, test } from "vitest";
import { run, script, writeRawShiftFile } from "./helpers.ts";

test("FEAT-216 doctor --quiet reports only through the exit code", () => {
  const healthy = script("01:00 start");
  expect(run(healthy, "02:00", "doctor", "--quiet")).toEqual([0, "", ""]);
  const broken = script("01:00 start");
  writeRawShiftFile(broken, "bad.json", "nope");
  expect(run(broken, "02:00", "doctor", "--quiet")).toEqual([1, "", ""]);
});
