import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-148 nightkit backup", () => {
  it("writes a dump of every shift into the backups folder", () => {
    const home = script(`
      04:00 start
      04:10 note "backup me"
      05:00 end
    `);
    const path = join(home, "backups", "backup-20261223-0530.json");
    expect(run(home, "05:30", "backup")).toEqual([0, `backup written: ${path}\n`, ""]);
    expect(readFileSync(path, "utf8")).toBe(run(home, "05:31", "dump")[1]);
  });
});
