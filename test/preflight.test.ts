import { describe, expect, it } from "vitest";
import { runPreflight } from "../src/preflight.ts";

describe("preflight checks", () => {
  it("Node.js version check passes", async () => {
    const result = await runPreflight();
    const nodeCheck = result.checks.find((c) => c.name === "Node.js version");
    expect(nodeCheck).toBeDefined();
    expect(nodeCheck?.ok).toBe(true);
  });

  it("Omega scope check passes", async () => {
    const result = await runPreflight();
    const omegaCheck = result.checks.find((c) => c.name === "Omega scope check");
    expect(omegaCheck).toBeDefined();
    expect(omegaCheck?.ok).toBe(true);
  });

  it("all checks present", async () => {
    const result = await runPreflight();
    const checkNames = result.checks.map((c) => c.name);
    expect(checkNames).toContain("Node.js version");
    expect(checkNames).toContain("Omega scope check");
    expect(checkNames).toContain("tickets/ FEAT-*.md files");
    expect(checkNames).toContain("target/package.json exists");
    expect(checkNames).toContain("tirion CLI on PATH");
  });
});
