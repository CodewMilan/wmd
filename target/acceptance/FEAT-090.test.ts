import { describe, expect, it } from "vitest";
import { freshHome, readShiftFile, run, seed } from "./helpers.ts";

describe("FEAT-090 checklist add", () => {
  it("adds numbered items to the open shift", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:05", "checklist", "add", "rotate", "certs")).toEqual([0, "item 1 added: rotate certs\n", ""]);
    expect(run(home, "17:06", "checklist", "add", "page db team")).toEqual([0, "item 2 added: page db team\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      checklist: [
        { text: "rotate certs", done: false },
        { text: "page db team", done: false },
      ],
    });
  });

  it("needs an open shift, item text and a known subcommand", () => {
    expect(run(freshHome(), "17:00", "checklist", "add", "x")).toEqual([1, "", "no open shift\n"]);
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:05", "checklist", "add")).toEqual([2, "", "item text required\n"]);
    expect(run(home, "17:05", "checklist", "remove", "1")).toEqual([
      2,
      "",
      "usage: nightkit checklist [add <text> | done <n>]\n",
    ]);
  });
});
