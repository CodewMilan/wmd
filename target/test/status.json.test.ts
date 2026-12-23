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

describe("status --json", () => {
  it("reports no open shift", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    expect(run(home, "2026-12-23T17:00:00.000Z", "status", "--json")).toBe('{"open":false}\n');
  });

  it("reports an open shift with whole minutes", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-23T17:00:00.000Z", "start");
    expect(run(home, "2026-12-23T17:05:59.000Z", "status", "--json")).toBe(
      '{"open":true,"id":"shift-20261223-1700","notes":0,"minutes":5}\n',
    );
  });
});
