import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-140 checklist --json", () => {
  it("prints the latest shift's checklist", () => {
    const home = script(`
      18:00 start
      18:01 checklist add "drain node 3"
      18:02 checklist done 1
    `);
    expect(run(home, "18:05", "checklist", "--json")).toEqual([0, '[{"text":"drain node 3","done":true}]\n', ""]);
  });

  it("prints an empty array, or fails with no shifts", () => {
    expect(run(script("18:00 start"), "18:05", "checklist", "--json")).toEqual([0, "[]\n", ""]);
    expect(run(freshHome(), "18:05", "checklist", "--json")).toEqual([1, "", "no shifts yet\n"]);
  });
});
