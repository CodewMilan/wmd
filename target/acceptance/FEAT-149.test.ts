import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-149 nightkit backups", () => {
  it("lists backup files oldest first with their shift counts", () => {
    const home = script(`
      01:00 start
      01:30 backup
      02:00 end
      03:00 start
      03:30 backup
    `);
    expect(run(home, "04:00", "backups")).toEqual([
      0,
      "backup-20261223-0130.json  1 shift\nbackup-20261223-0330.json  2 shifts\n",
      "",
    ]);
  });

  it("says when there are none", () => {
    expect(run(freshHome(), "04:00", "backups")).toEqual([0, "no backups\n", ""]);
  });
});
