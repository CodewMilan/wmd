import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-105 handoffs --to", () => {
  const home = seed([
    ["10:00", "start"],
    ["11:00", "handoff", "Sam"],
    ["12:00", "start"],
    ["13:00", "handoff", "Ana"],
    ["14:00", "start"],
    ["15:00", "handoff", "sam"],
  ]);

  it("filters handoffs by recipient, case-insensitively", () => {
    expect(run(home, "16:00", "handoffs", "--to", "SAM")).toEqual([
      0,
      "shift-20261223-1000  -> Sam\nshift-20261223-1400  -> sam\n",
      "",
    ]);
  });

  it("says when nothing matches and rejects a missing value", () => {
    expect(run(home, "16:00", "handoffs", "--to", "Lee")).toEqual([0, "no handoffs match\n", ""]);
    expect(run(home, "16:00", "handoffs", "--to")).toEqual([2, "", "to value required\n"]);
  });
});
