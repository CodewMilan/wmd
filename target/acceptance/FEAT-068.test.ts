import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-068 list --tag", () => {
  const home = seed([
    ["10:00", "start"],
    ["10:10", "note", "--tag", "db", "one"],
    ["11:00", "end"],
    ["12:00", "start"],
    ["12:10", "note", "two"],
    ["13:00", "end"],
    ["14:00", "start"],
    ["14:10", "note", "--tag", "DB", "three"],
  ]);

  it("keeps shifts with a note carrying the tag, case-insensitively", () => {
    expect(run(home, "15:00", "list", "--tag", "Db")).toEqual([
      0,
      "shift-20261223-1000  1 note  ended\nshift-20261223-1400  1 note  open\n",
      "",
    ]);
  });

  it("says when nothing matches and rejects a missing value", () => {
    expect(run(home, "15:00", "list", "--tag", "api")).toEqual([0, "no shifts match\n", ""]);
    expect(run(home, "15:00", "list", "--tag")).toEqual([2, "", "tag value required\n"]);
  });
});
