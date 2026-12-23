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

  it("groups by UTC start date and counts open shifts up to now", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-22T23:00:00.000Z", "start");
    run(home, "2026-12-23T00:30:00.000Z", "end");
    run(home, "2026-12-23T10:00:00.000Z", "start");
    run(home, "2026-12-23T10:05:00.000Z", "note", "hi");
    expect(run(home, "2026-12-23T12:05:00.000Z", "daily")).toBe(
      "2026-12-22  1 shift  0 notes  1h 30m\n2026-12-23  1 shift  1 note  2h 05m\n",
    );
  });
});
