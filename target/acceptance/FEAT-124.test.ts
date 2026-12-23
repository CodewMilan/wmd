import { describe, expect, it } from "vitest";
import { freshHome, readShiftFile, run, script } from "./helpers.ts";

const openWithTaggedNote = () =>
  script(`
    21:00 start
    21:05 note --tag ops "rebooted edge"
  `);

describe("FEAT-124 nightkit tag", () => {
  it("adds tags to an existing note", () => {
    const home = openWithTaggedNote();
    expect(run(home, "21:10", "tag", "1", "Edge", "ops", "p2")).toEqual([0, "tagged (1): #ops #edge #p2\n", ""]);
    expect(readShiftFile(home, "shift-20261223-2100")).toMatchObject({ notes: [{ tags: ["ops", "edge", "p2"] }] });
  });

  it("applies the usual tag rules", () => {
    expect(run(openWithTaggedNote(), "21:10", "tag", "1", "a", "b", "c", "d", "e")).toEqual([2, "", "at most 5 tags per note\n"]);
    expect(run(openWithTaggedNote(), "21:10", "tag", "1", "no!")).toEqual([2, "", "invalid tag: no!\n"]);
    expect(run(openWithTaggedNote(), "21:10", "tag", "1")).toEqual([2, "", "tag value required\n"]);
  });

  it("checks the note number and the open shift", () => {
    expect(run(openWithTaggedNote(), "21:10", "tag", "2", "x")).toEqual([2, "", "no note 2\n"]);
    expect(run(openWithTaggedNote(), "21:10", "tag")).toEqual([2, "", "note number required\n"]);
    expect(run(freshHome(), "21:10", "tag", "1", "x")).toEqual([1, "", "no open shift\n"]);
  });
});
