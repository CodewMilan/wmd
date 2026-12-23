import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-159 mttr --json", () => {
  it("prints the closed count and mean minutes", () => {
    const home = script(`
      07:00 start
      07:00 incident open one
      07:10 incident close 1
      07:20 incident open two
      07:40 incident close 2
      07:45 incident open three
    `);
    expect(run(home, "08:00", "mttr", "--json")).toEqual([0, '{"closed":2,"meanMinutes":15}\n', ""]);
    expect(run(freshHome(), "08:00", "mttr", "--json")).toEqual([0, '{"closed":0,"meanMinutes":null}\n', ""]);
  });
});
