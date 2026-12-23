import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-080 export --csv --id", () => {
  const home = seed([
    ["13:00", "start"],
    ["13:10", "note", "early"],
    ["14:00", "end"],
    ["17:00", "start"],
    ["17:10", "note", "late"],
  ]);

  it("exports a chosen shift instead of the latest", () => {
    expect(run(home, "18:00", "export", "--csv", "--id", "shift-20261223-1300")).toEqual([
      0,
      "at,text,tags\n2026-12-23T13:10:00.000Z,early,\n",
      "",
    ]);
  });

  it("rejects an unknown or missing id", () => {
    expect(run(home, "18:00", "export", "--csv", "--id", "shift-20990101-0000")).toEqual([
      1,
      "",
      "unknown shift: shift-20990101-0000\n",
    ]);
    expect(run(home, "18:00", "export", "--csv", "--id")).toEqual([2, "", "id value required\n"]);
  });
});
