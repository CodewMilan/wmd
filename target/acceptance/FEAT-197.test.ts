import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-197 mentions --shift", () => {
  const home = script(`
    01:00 start
    01:05 note "@kim paged"
    02:00 end
    03:00 start
    03:05 note "@lee and @kim"
    03:06 note "@lee again"
  `);

  it("counts mentions within one shift", () => {
    expect(run(home, "04:00", "mentions", "--shift", "shift-20261223-0300")).toEqual([0, "@lee  2\n@kim  1\n", ""]);
  });

  it("rejects an unknown shift", () => {
    expect(run(home, "04:00", "mentions", "--shift", "shift-nope")).toEqual([1, "", "unknown shift: shift-nope\n"]);
  });
});
