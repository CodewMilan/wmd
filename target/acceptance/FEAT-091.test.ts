import { describe, expect, it } from "vitest";
import { readShiftFile, run, seed } from "./helpers.ts";

const withItem = () => seed([["17:00", "start"], ["17:01", "checklist", "add", "rotate certs"]]);

describe("FEAT-091 checklist done", () => {
  it("ticks an item off once", () => {
    const home = withItem();
    expect(run(home, "17:10", "checklist", "done", "1")).toEqual([0, "item 1 done\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ checklist: [{ text: "rotate certs", done: true }] });
    expect(run(home, "17:11", "checklist", "done", "1")).toEqual([1, "", "item 1 already done\n"]);
  });

  it("rejects bad and missing item numbers", () => {
    for (const n of ["0", "2", "one"]) {
      expect(run(withItem(), "17:10", "checklist", "done", n)).toEqual([2, "", `no item ${n}\n`]);
    }
    expect(run(withItem(), "17:10", "checklist", "done")).toEqual([2, "", "item number required\n"]);
  });
});
