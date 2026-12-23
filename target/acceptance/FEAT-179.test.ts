import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-179 search --shift", () => {
  const home = script(`
    01:00 start
    01:10 note "kafka lag"
    02:00 end
    03:00 start
    03:10 note "kafka lag again"
  `);

  it("searches one shift only", () => {
    expect(run(home, "04:00", "search", "kafka", "--shift", "shift-20261223-0300")).toEqual([
      0,
      "shift-20261223-0300  03:10  kafka lag again\n",
      "",
    ]);
  });

  it("rejects unknown or missing ids", () => {
    expect(run(home, "04:00", "search", "kafka", "--shift", "shift-x")).toEqual([1, "", "unknown shift: shift-x\n"]);
    expect(run(home, "04:00", "search", "kafka", "--shift")).toEqual([2, "", "id value required\n"]);
  });
});
