import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url));
const run = (...args: string[]) =>
  execFileSync(process.execPath, [cli, ...args], { encoding: "utf8" });

describe("cli --json", () => {
  it("prints parseable JSON with key `greeting`", () => {
    const out = run("--json");
    expect(JSON.parse(out)).toEqual({ greeting: "hello night" });
    expect(out.trim()).toBe('{"greeting":"hello night"}');
  });

  it("default output is unchanged", () => {
    expect(run()).toBe("hello night\n");
  });
});
