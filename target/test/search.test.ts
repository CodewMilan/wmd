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

describe("search", () => {
  it("matches case-insensitively across shifts", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-23T10:00:00.000Z", "start");
    run(home, "2026-12-23T10:05:00.000Z", "note", "Deploy done");
    expect(run(home, "2026-12-23T11:00:00.000Z", "search", "deploy")).toBe(
      "shift-20261223-1000  10:05  Deploy done\n",
    );
  });

  it("prints no matches with no shifts", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    expect(run(home, "2026-12-23T11:00:00.000Z", "search", "x")).toBe("no matches\n");
  });

  it("rejects an empty query", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    const r = spawnSync(process.execPath, [cli, "search", ""], {
      encoding: "utf8",
      env: { ...process.env, NIGHTKIT_HOME: home },
    });
    expect(r.status).toBe(2);
    expect(r.stderr).toBe("search query required\n");
  });
});
