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

describe("tags", () => {
  it("says when there are no tags", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    expect(run(home, "2026-12-23T17:00:00.000Z", "tags")).toBe("no tags yet\n");
  });

  it("sorts by count then name", () => {
    const home = mkdtempSync(join(tmpdir(), "nk-"));
    run(home, "2026-12-23T10:00:00.000Z", "start");
    run(home, "2026-12-23T10:10:00.000Z", "note", "--tag", "b", "--tag", "a", "x");
    run(home, "2026-12-23T10:20:00.000Z", "note", "--tag", "c", "--tag", "c", "y");
    run(home, "2026-12-23T10:30:00.000Z", "note", "--tag", "c", "z");
    expect(run(home, "2026-12-23T11:00:00.000Z", "tags")).toBe("c  2\na  1\nb  1\n");
  });
});
