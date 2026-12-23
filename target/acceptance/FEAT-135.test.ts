import { describe, expect, it } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

describe("FEAT-135 incident reopen", () => {
  it("reopens a closed incident", () => {
    const home = script(`
      12:00 start
      12:05 incident open flapping
      12:20 incident close 1
    `);
    expect(run(home, "12:30", "incident", "reopen", "1")).toEqual([0, "incident 1 reopened\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1200")).toMatchObject({ incidents: [{ title: "flapping", closedAt: null }] });
    expect(run(home, "12:31", "incident", "reopen", "1")).toEqual([1, "", "incident 1 is open\n"]);
  });
});
