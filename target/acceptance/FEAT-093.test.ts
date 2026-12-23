import { describe, expect, it } from "vitest";
import { at, readShiftFile, run, seed } from "./helpers.ts";

const twoOpenItems = () =>
  seed([
    ["17:00", "start"],
    ["17:01", "checklist", "add", "rotate certs"],
    ["17:02", "checklist", "add", "page db team"],
  ]);

describe("FEAT-093 end guards open checklist items", () => {
  it("refuses to end while items are open and keeps the shift open", () => {
    const home = twoOpenItems();
    expect(run(home, "18:00", "end")).toEqual([1, "", "2 checklist items open (use --force)\n"]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ endedAt: null });
    run(home, "18:01", "checklist", "done", "1");
    expect(run(home, "18:02", "end")).toEqual([1, "", "1 checklist item open (use --force)\n"]);
  });

  it("ends anyway with --force, and normally once everything is done", () => {
    const forced = twoOpenItems();
    expect(run(forced, "18:00", "end", "--force")).toEqual([0, "ended shift-20261223-1700 · 0 notes · 1h 00m\n", ""]);
    expect(readShiftFile(forced, "shift-20261223-1700")).toMatchObject({ endedAt: at("18:00") });
    const tidy = seed([["17:00", "start"], ["17:01", "checklist", "add", "x"], ["17:02", "checklist", "done", "1"]]);
    expect(run(tidy, "18:00", "end")[0]).toBe(0);
  });
});
