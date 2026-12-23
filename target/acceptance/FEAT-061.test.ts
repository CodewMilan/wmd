import { describe, expect, it } from "vitest";
import { at, freshHome, readShiftFile, run, seed } from "./helpers.ts";

const USAGE = "usage: nightkit incident open <title> | close <n>\n";

describe("FEAT-061 nightkit incident open", () => {
  it("numbers incidents in the open shift", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:10", "incident", "open", "db", "down")).toEqual([0, "incident 1 opened: db down\n", ""]);
    expect(run(home, "17:20", "incident", "open", "cert expired")).toEqual([0, "incident 2 opened: cert expired\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      incidents: [
        { title: "db down", openedAt: at("17:10"), closedAt: null },
        { title: "cert expired", openedAt: at("17:20"), closedAt: null },
      ],
    });
  });

  it("needs an open shift and a title", () => {
    expect(run(freshHome(), "17:00", "incident", "open", "x")).toEqual([1, "", "no open shift\n"]);
    expect(run(seed([["17:00", "start"]]), "17:10", "incident", "open")).toEqual([2, "", "incident title required\n"]);
  });

  it("prints usage for anything else", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:10", "incident")).toEqual([2, "", USAGE]);
    expect(run(home, "17:10", "incident", "reopen", "1")).toEqual([2, "", USAGE]);
  });
});
