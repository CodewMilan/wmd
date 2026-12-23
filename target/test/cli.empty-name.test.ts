import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url));
const run = (...args: string[]) =>
  spawnSync(process.execPath, [cli, ...args], { encoding: "utf8" });

describe("cli empty name", () => {
  it("rejects an empty name with exit code 2", () => {
    const result = run("");
    expect(result.status).toBe(2);
    expect(result.stderr).toBe("name required\n");
    expect(result.stdout).toBe("");
  });

  it("rejects a whitespace-only name", () => {
    const result = run("   ");
    expect(result.status).toBe(2);
    expect(result.stderr).toBe("name required\n");
    expect(result.stdout).toBe("");
  });

  it("still greets a normal name", () => {
    const result = run("milan");
    expect(result.status).toBe(0);
    expect(result.stdout).toBe("hello milan\n");
  });
});
