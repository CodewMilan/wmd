import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-056 export --csv --all", () => {
  const home = seed([
    ["13:00", "start"],
    ["13:10", "note", "--tag", "db", "db, slow"],
    ["14:00", "end"],
    ["17:00", "start"],
    ["17:05", "note", "paged"],
  ]);
  const csv = [
    "shift,at,text,tags",
    'shift-20261223-1300,2026-12-23T13:10:00.000Z,"db, slow",db',
    "shift-20261223-1700,2026-12-23T17:05:00.000Z,paged,",
    "",
  ].join("\n");

  it("exports notes from every shift with a shift column, in either flag order", () => {
    expect(run(home, "18:00", "export", "--csv", "--all")).toEqual([0, csv, ""]);
    expect(run(home, "18:00", "export", "--all", "--csv")).toEqual([0, csv, ""]);
  });

  it("still needs a format and at least one shift", () => {
    expect(run(home, "18:00", "export", "--all")).toEqual([2, "", "export format required: --csv\n"]);
    expect(run(freshHome(), "18:00", "export", "--csv", "--all")).toEqual([1, "", "no shifts yet\n"]);
  });
});
