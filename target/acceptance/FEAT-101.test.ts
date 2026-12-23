import { describe, expect, it } from "vitest";
import { at, readShiftFile, run, seed } from "./helpers.ts";

const TARGET = "shift-20261223-1300";
const SOURCE = "shift-20261223-1000";
const twoEnded = () =>
  seed([
    ["10:00", "start"],
    ["10:30", "note", "early"],
    ["11:00", "end"],
    ["13:00", "start"],
    ["13:15", "note", "late"],
    ["14:00", "end"],
  ]);

describe("FEAT-101 nightkit merge", () => {
  it("folds the source shift into the target and deletes the source", () => {
    const home = twoEnded();
    expect(run(home, "15:00", "merge", TARGET, SOURCE)).toEqual([0, `merged ${SOURCE} into ${TARGET} (2 notes)\n`, ""]);
    expect(readShiftFile(home, SOURCE)).toBeNull();
    expect(readShiftFile(home, TARGET)).toMatchObject({
      id: TARGET,
      startedAt: at("10:00"),
      endedAt: at("14:00"),
      notes: [{ text: "early" }, { text: "late" }],
    });
  });

  it("refuses open, unknown, identical and missing shifts", () => {
    const open = seed([["15:00", "start"]], twoEnded());
    expect(run(open, "16:00", "merge", TARGET, "shift-20261223-1500")).toEqual([1, "", "cannot merge an open shift\n"]);
    expect(run(open, "16:00", "merge", TARGET, "shift-20990101-0000")).toEqual([1, "", "unknown shift: shift-20990101-0000\n"]);
    expect(run(open, "16:00", "merge", TARGET, TARGET)).toEqual([2, "", "cannot merge a shift into itself\n"]);
    expect(run(open, "16:00", "merge", TARGET)).toEqual([2, "", "usage: nightkit merge <target> <source>\n"]);
  });
});
