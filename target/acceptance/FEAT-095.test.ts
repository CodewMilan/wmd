import { describe, expect, it } from "vitest";
import { at, readShiftFile, run, seed } from "./helpers.ts";

describe("FEAT-095 note --link", () => {
  it("stores an http or https link on the note", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:10", "note", "--link", "https://ci.example/run/42", "deploy", "log")).toEqual([0, "noted (1)\n", ""]);
    expect(run(home, "17:20", "note", "plain")).toEqual([0, "noted (2)\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      notes: [
        { at: at("17:10"), text: "deploy log", tags: [], link: "https://ci.example/run/42" },
        { at: at("17:20"), text: "plain", tags: [] },
      ],
    });
  });

  it("rejects missing and non-web links", () => {
    const home = seed([["17:00", "start"]]);
    expect(run(home, "17:10", "note", "x", "--link")).toEqual([2, "", "link value required\n"]);
    expect(run(home, "17:10", "note", "--link", "ftp://files", "x")).toEqual([2, "", "invalid link\n"]);
  });
});
