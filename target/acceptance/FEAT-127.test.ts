import { describe, expect, it } from "vitest";
import { freshHome, readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-127 nightkit dedupe", () => {
  it("drops notes that repeat the note right before them", () => {
    const home = script(`
      16:00 start
      16:01 note ping
      16:02 note ping
      16:03 note pong
      16:04 note ping
      16:05 note "ping "
    `);
    expect(run(home, "16:10", "dedupe")).toEqual([0, "removed 2 duplicate notes\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1600")).toMatchObject({
      notes: [{ text: "ping" }, { text: "pong" }, { text: "ping" }],
    });
    expect(run(home, "16:11", "dedupe")).toEqual([0, "removed 0 duplicate notes\n", ""]);
  });

  it("needs an open shift", () => {
    expect(run(freshHome(), "16:00", "dedupe")).toEqual([1, "", "no open shift\n"]);
  });
});
