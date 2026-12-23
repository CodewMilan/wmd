import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-123 tags --shift", () => {
  const home = script(`
    07:00 start
    07:10 note --tag net uplink
    07:20 note --tag net --tag dns resolver
    08:00 end
    09:00 start
    09:10 note --tag dns again
  `);

  it("counts tags within one shift", () => {
    expect(run(home, "10:00", "tags", "--shift", "shift-20261223-0700")).toEqual([0, "net  2\ndns  1\n", ""]);
  });

  it("handles shifts without tags, unknown ids and a missing value", () => {
    const untagged = script(`
      07:00 start
      07:05 note plain
    `);
    expect(run(untagged, "08:00", "tags", "--shift", "shift-20261223-0700")).toEqual([0, "no tags yet\n", ""]);
    expect(run(home, "10:00", "tags", "--shift", "shift-20990101-0000")).toEqual([1, "", "unknown shift: shift-20990101-0000\n"]);
    expect(run(home, "10:00", "tags", "--shift")).toEqual([2, "", "id value required\n"]);
  });
});
