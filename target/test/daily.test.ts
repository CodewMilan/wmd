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

describe("daily", () => {
  it("says when there are no shifts", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    expect(run(home, "2026-12-23T17:00:00.000Z", "daily")).toBe("no shifts yet\n");
  });

  it("counts an open shift up to now, singular and plural", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-23T10:00:00.000Z", "start");
    expect(run(home, "2026-12-23T12:05:00.000Z", "daily")).toBe("2026-12-23  1 shift  0 notes  2h 05m\n");
  });
});
