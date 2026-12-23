import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-103 incidents --all", () => {
  it("lists incidents from every shift, prefixed with the shift id", () => {
    const home = seed([
      ["13:00", "start"],
      ["13:10", "incident", "open", "disk full"],
      ["13:40", "incident", "close", "1"],
      ["14:00", "end"],
      ["17:00", "start"],
      ["17:05", "incident", "open", "db down"],
    ]);
    expect(run(home, "18:00", "incidents", "--all")).toEqual([
      0,
      "shift-20261223-1300  #1 closed 13:10-13:40 (0h 30m) · disk full\nshift-20261223-1700  #1 open since 17:05 · db down\n",
      "",
    ]);
  });

  it("says when there are none, even with no shifts", () => {
    expect(run(freshHome(), "18:00", "incidents", "--all")).toEqual([0, "no incidents\n", ""]);
  });
});
