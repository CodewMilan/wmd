import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-060 nightkit handoffs", () => {
  it("says when nobody has handed off", () => {
    expect(run(seed([["17:00", "start"], ["18:00", "end"]]), "19:00", "handoffs")).toEqual([0, "no handoffs yet\n", ""]);
  });

  it("lists handed-off shifts oldest first", () => {
    const home = seed([
      ["10:00", "start"],
      ["11:00", "handoff", "Sam"],
      ["12:00", "start"],
      ["13:00", "end"],
      ["14:00", "start"],
      ["15:00", "handoff", "Ana", "Ruiz"],
    ]);
    expect(run(home, "16:00", "handoffs")).toEqual([
      0,
      "shift-20261223-1000  -> Sam\nshift-20261223-1400  -> Ana Ruiz\n",
      "",
    ]);
  });
});
