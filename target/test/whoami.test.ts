import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { runWhoami } from "../src/whoami.ts";

function run(config?: Record<string, string>): string {
  const home = mkdtempSync(join(tmpdir(), "nk-whoami-"));
  if (config) writeFileSync(join(home, "config.json"), JSON.stringify(config));
  vi.stubEnv("NIGHTKIT_HOME", home);
  let out = "";
  vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
    out += String(chunk);
    return true;
  });
  expect(runWhoami([])).toBe(0);
  return out;
}

describe("whoami", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it("is anonymous without config", () => {
    expect(run()).toBe("anonymous\n");
  });

  it("prints the name alone", () => {
    expect(run({ name: "Milan" })).toBe("Milan\n");
  });

  it("prints name and team", () => {
    expect(run({ name: "Milan", team: "night ops" })).toBe("Milan (night ops)\n");
  });

  it("ignores a team without a name", () => {
    expect(run({ team: "night" })).toBe("anonymous\n");
  });
});
