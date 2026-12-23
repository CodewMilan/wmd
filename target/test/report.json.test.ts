import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url));
const run = (home: string, now: string, ...args: string[]) =>
  execFileSync(process.execPath, [cli, ...args], {
    encoding: "utf8",
    env: { ...process.env, NIGHTKIT_HOME: home, NIGHTKIT_NOW: now },
  });

describe("report --json", () => {
  it("prints an ended shift as one line", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-23T17:00:00.000Z", "start");
    run(home, "2026-12-23T18:30:59.000Z", "end");
    const out = run(home, "2026-12-23T20:00:00.000Z", "report", "--json");
    expect(out.endsWith("\n")).toBe(true);
    expect(JSON.parse(out)).toEqual({
      id: "shift-20261223-1700",
      startedAt: "2026-12-23T17:00:00.000Z",
      endedAt: "2026-12-23T18:30:59.000Z",
      minutes: 90,
      notes: [],
    });
  });

  it("fails with no shifts", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    const r = spawnSync(process.execPath, [cli, "report", "--json"], {
      encoding: "utf8",
      env: { ...process.env, NIGHTKIT_HOME: home },
    });
    expect(r.status).toBe(1);
    expect(r.stderr).toBe("no shifts yet\n");
  });
});
