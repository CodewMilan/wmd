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
  run(home, "2026-12-23T17:00:00.000Z", "start");
  run(home, "2026-12-23T17:10:00.000Z", "note", "--tag", "deploy", "deployed");
  run(home, "2026-12-23T17:20:00.000Z", "note", "coffee");
  return home;
}

describe("report --tag", () => {
  it("shows a filtered count and zero matches", () => {
    const home = seeded();
    const hit = run(home, "2026-12-23T19:00:00.000Z", "report", "--tag", "Deploy");
    expect(hit.stdout).toContain("Notes: 1\n");
    expect(hit.stdout).not.toContain("coffee");
    const miss = run(home, "2026-12-23T19:00:00.000Z", "report", "--tag", "nope");
    expect(miss.stdout).toContain("Notes: 0\n");
    expect(miss.stdout).toContain("- no notes");
  });

  it("rejects a missing or blank value", () => {
    const home = seeded();
    for (const args of [["--tag"], ["--tag", " "]]) {
      const r = run(home, "2026-12-23T19:00:00.000Z", "report", ...args);
      expect(r.status).toBe(2);
      expect(r.stderr).toBe("tag value required\n");
    }
  });
});
