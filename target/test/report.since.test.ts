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
  run(home, "2026-12-23T17:10:00.000Z", "note", "--tag", "deploy", "early");
  run(home, "2026-12-23T18:00:00.000Z", "note", "--tag", "deploy", "on time");
  run(home, "2026-12-23T18:30:00.000Z", "note", "late");
  return home;
}

const NOW = "2026-12-23T19:00:00.000Z";

describe("report --since", () => {
  it("keeps notes at or after the time", () => {
    const r = run(seeded(), NOW, "report", "--since", "2026-12-23T18:00:00.000Z");
    expect(r.stdout).toContain("Notes: 2\n");
    expect(r.stdout).not.toContain("early");
  });

  it("shows zero notes when nothing matches", () => {
    const r = run(seeded(), NOW, "report", "--since", "2026-12-24T00:00:00.000Z");
    expect(r.stdout).toContain("Notes: 0\n");
    expect(r.stdout).toContain("- no notes");
  });

  it("combines with --tag and --json", () => {
    const r = run(seeded(), NOW, "report", "--since", "2026-12-23T18:00:00.000Z", "--tag", "deploy", "--json");
    const parsed = JSON.parse(r.stdout);
    expect(parsed.notes.map((n: { text: string }) => n.text)).toEqual(["on time"]);
  });

  it("rejects a missing or invalid value", () => {
    for (const args of [["--since"], ["--since", "yesterday"], ["--since", ""]]) {
      const r = run(seeded(), NOW, "report", ...args);
      expect(r.status).toBe(2);
      expect(r.stderr).toBe("invalid --since value\n");
    }
  });
});
