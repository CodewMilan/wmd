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

describe("status owner", () => {
  it("appends the stored owner", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-23T17:00:00.000Z", "config", "set", "name", "Milan");
    run(home, "2026-12-23T17:00:00.000Z", "start");
    expect(run(home, "2026-12-23T18:00:00.000Z", "status")).toBe(
      "shift shift-20261223-1700 · open · 0 notes · 1h 00m · by Milan\n",
    );
  });

  it("omits the owner when absent", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-23T17:00:00.000Z", "start");
    expect(run(home, "2026-12-23T18:00:00.000Z", "status")).toBe(
      "shift shift-20261223-1700 · open · 0 notes · 1h 00m\n",
    );
  });
});
