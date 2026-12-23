import { expect, test } from "vitest";
import { freshHome, readShiftFile, run, script } from "./helpers.ts";

test("FEAT-193 unpin --all clears every pin in the open shift", () => {
  const home = script(`
    16:00 start
    16:01 note --pin one
    16:02 note two
    16:03 note --pin three
  `);
  expect(run(home, "16:30", "unpin", "--all")).toEqual([0, "unpinned 2 notes\n", ""]);
  const notes = (readShiftFile(home, "shift-20261223-1600") as { notes: Array<{ pinned?: boolean }> }).notes;
  expect(notes.some((note) => note.pinned)).toBe(false);
  expect(run(freshHome(), "16:30", "unpin", "--all")).toEqual([1, "", "no open shift\n"]);
});
