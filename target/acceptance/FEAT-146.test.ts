import { describe, expect, it } from "vitest";
import { freshHome, run } from "./helpers.ts";

describe("FEAT-146 help <command>", () => {
  it("prints only the usage lines for that command", () => {
    const [code, out] = run(freshHome(), "09:00", "help", "tail");
    expect(code).toBe(0);
    const lines = out.trimEnd().split("\n");
    expect(lines.length).toBeGreaterThan(0);
    for (const line of lines) expect(line.trimStart()).toMatch(/^nightkit tail\b/);
  });

  it("does not mix up commands that share a prefix", () => {
    const out = run(freshHome(), "09:00", "help", "incident")[1];
    expect(out).toMatch(/nightkit incident /);
    expect(out).not.toMatch(/nightkit incidents/);
  });

  it("rejects an unknown command", () => {
    expect(run(freshHome(), "09:00", "help", "teleport")).toEqual([2, "", "unknown command: teleport\n"]);
  });
});
