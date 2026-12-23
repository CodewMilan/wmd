import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-109 export --csv --tag", () => {
  const home = seed([
    ["13:00", "start"],
    ["13:05", "note", "--tag", "db", "vacuum ran"],
    ["14:00", "end"],
    ["17:00", "start"],
    ["17:05", "note", "--tag", "DB", "--tag", "api", "failover"],
    ["17:10", "note", "coffee"],
  ]);

  it("keeps only notes with the tag in the latest shift", () => {
    expect(run(home, "18:00", "export", "--csv", "--tag", "db")).toEqual([
      0,
      "at,text,tags\n2026-12-23T17:05:00.000Z,failover,db;api\n",
      "",
    ]);
  });

  it("combines with --all and rejects a missing value", () => {
    expect(run(home, "18:00", "export", "--csv", "--all", "--tag", "db")[1]).toBe(
      "shift,at,text,tags\nshift-20261223-1300,2026-12-23T13:05:00.000Z,vacuum ran,db\nshift-20261223-1700,2026-12-23T17:05:00.000Z,failover,db;api\n",
    );
    expect(run(home, "18:00", "export", "--csv", "--tag")).toEqual([2, "", "tag value required\n"]);
  });
});
