import { spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url));
const run = (home: string, now: string, ...args: string[]) =>
  spawnSync(process.execPath, [cli, ...args], {
    encoding: "utf8",
    env: { ...process.env, NIGHTKIT_HOME: home, NIGHTKIT_NOW: now },
  });

function seeded(): string {
  const home = mkdtempSync(join(tmpdir(), "nk-"));
  run(home, "2026-12-23T13:00:00.000Z", "start");
  run(home, "2026-12-23T13:30:00.000Z", "note", "early");
  run(home, "2026-12-23T14:00:00.000Z", "end");
  run(home, "2026-12-23T17:00:00.000Z", "start");
  run(home, "2026-12-23T17:10:00.000Z", "note", "late");
  return home;
}

describe("report --id", () => {
  it("reports the chosen shift in markdown and json", () => {
    const home = seeded();
    const md = run(home, "2026-12-23T18:00:00.000Z", "report", "--id", "shift-20261223-1300");
    expect(md.stdout).toContain("# Shift shift-20261223-1300\n");
    expect(md.stdout).not.toContain("late");
    const json = run(home, "2026-12-23T18:00:00.000Z", "report", "--id", "shift-20261223-1300", "--json");
    expect(JSON.parse(json.stdout).id).toBe("shift-20261223-1300");
  });

  it("fails for unknown ids and missing values", () => {
    const home = seeded();
    const unknown = run(home, "2026-12-23T18:00:00.000Z", "report", "--id", "../x");
    expect(unknown.status).toBe(1);
    expect(unknown.stderr).toBe("unknown shift: ../x\n");
    for (const args of [["--id"], ["--id", "--json"]]) {
      const r = run(home, "2026-12-23T18:00:00.000Z", "report", ...args);
      expect(r.status).toBe(2);
      expect(r.stderr).toBe("id value required\n");
    }
  });
});
