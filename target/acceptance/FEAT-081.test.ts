import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-081 list --owner", () => {
  const home = seed([
    ["09:00", "config", "set", "name", "Milan"],
    ["10:00", "start"],
    ["11:00", "end"],
    ["11:30", "config", "set", "name", "Sam"],
    ["12:00", "start"],
    ["13:00", "end"],
    ["13:30", "config", "set", "name", "MILAN"],
    ["14:00", "start"],
  ]);

  it("keeps shifts opened by that owner, case-insensitively", () => {
    expect(run(home, "15:00", "list", "--owner", "milan")).toEqual([
      0,
      "shift-20261223-1000  0 notes  ended\nshift-20261223-1400  0 notes  open\n",
      "",
    ]);
  });

  it("says when nothing matches and rejects a missing value", () => {
    expect(run(home, "15:00", "list", "--owner", "Ana")).toEqual([0, "no shifts match\n", ""]);
    expect(run(home, "15:00", "list", "--owner")).toEqual([2, "", "owner value required\n"]);
  });
});
