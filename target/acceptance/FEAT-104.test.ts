import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-104 nightkit mttr", () => {
  it("averages time to resolve closed incidents across shifts, ignoring open ones", () => {
    const home = seed([
      ["13:00", "start"],
      ["13:10", "incident", "open", "disk full"],
      ["13:30", "incident", "close", "1"],
      ["14:00", "end"],
      ["17:00", "start"],
      ["17:05", "incident", "open", "db down"],
      ["17:45", "incident", "close", "1"],
      ["17:50", "incident", "open", "still burning"],
    ]);
    expect(run(home, "19:00", "mttr")).toEqual([0, "incidents closed: 2\nmean time to resolve: 0h 30m\n", ""]);
  });

  it("says when nothing has been resolved", () => {
    expect(run(seed([["17:00", "start"], ["17:05", "incident", "open", "x"]]), "18:00", "mttr")).toEqual([
      0,
      "no closed incidents\n",
      "",
    ]);
  });
});
