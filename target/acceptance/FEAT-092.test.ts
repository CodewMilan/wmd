import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-092 checklist listing", () => {
  it("shows the latest shift's items with their state", () => {
    const home = seed([
      ["17:00", "start"],
      ["17:01", "checklist", "add", "rotate certs"],
      ["17:02", "checklist", "add", "page db team"],
      ["17:30", "checklist", "done", "1"],
    ]);
    expect(run(home, "18:00", "checklist")).toEqual([0, "[x] 1 rotate certs\n[ ] 2 page db team\n", ""]);
  });

  it("handles an empty checklist and no shifts", () => {
    expect(run(seed([["17:00", "start"]]), "18:00", "checklist")).toEqual([0, "no checklist items\n", ""]);
    expect(run(freshHome(), "18:00", "checklist")).toEqual([1, "", "no shifts yet\n"]);
  });
});
