import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-211 tail --all prints every note of the latest shift", () => {
  const home = script(`
    12:00 start
    12:01 note n1
    12:02 note n2
    12:03 note n3
    12:04 note n4
    12:05 note n5
    12:06 note n6
  `);
  const out = run(home, "13:00", "tail", "--all")[1];
  expect(out.split("\n").filter(Boolean)).toHaveLength(6);
  expect(out.startsWith("12:01  n1\n")).toBe(true);
});
