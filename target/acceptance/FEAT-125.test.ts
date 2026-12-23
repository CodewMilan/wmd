import { describe, expect, it } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

const twoTags = () =>
  script(`
    22:00 start
    22:01 note --tag cache --tag redis "flushed cache"
  `);

describe("FEAT-125 nightkit untag", () => {
  it("removes one tag from a note", () => {
    const home = twoTags();
    expect(run(home, "22:05", "untag", "1", "REDIS")).toEqual([0, "untagged (1): redis\n", ""]);
    expect(readShiftFile(home, "shift-20261223-2200")).toMatchObject({ notes: [{ tags: ["cache"] }] });
  });

  it("refuses a tag the note does not have, and a missing tag", () => {
    expect(run(twoTags(), "22:05", "untag", "1", "db")).toEqual([1, "", "note 1 has no tag db\n"]);
    expect(run(twoTags(), "22:05", "untag", "1")).toEqual([2, "", "tag value required\n"]);
    expect(run(twoTags(), "22:05", "untag", "9", "cache")).toEqual([2, "", "no note 9\n"]);
  });
});
