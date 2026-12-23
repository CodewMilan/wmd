import { execFileSync } from "node:child_process";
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

describe("stats", () => {
  it("omits longest with no shifts", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    expect(run(home, "2026-12-23T17:00:00.000Z", "stats")).toBe("shifts: 0\nnotes: 0\nopen: 0\n");
  });

  it("picks the older shift on a tie", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-23T10:00:00.000Z", "start");
    run(home, "2026-12-23T11:00:00.000Z", "end");
    run(home, "2026-12-23T12:00:00.000Z", "start");
    run(home, "2026-12-23T13:00:00.000Z", "end");
    expect(run(home, "2026-12-23T14:00:00.000Z", "stats")).toBe(
      "shifts: 2\nnotes: 0\nopen: 0\nlongest: shift-20261223-1000 (1h 00m)\n",
    );
  });

  it("measures an open shift up to now", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-23T10:00:00.000Z", "start");
    expect(run(home, "2026-12-23T12:05:00.000Z", "stats")).toBe(
      "shifts: 1\nnotes: 0\nopen: 1\nlongest: shift-20261223-1000 (2h 05m)\n",
    );
  });
});
