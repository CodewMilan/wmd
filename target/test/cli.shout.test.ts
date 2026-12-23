import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const cli = fileURLToPath(new URL("../src/cli.ts", import.meta.url));
const run = (...args: string[]) =>
  execFileSync(process.execPath, [cli, ...args], { encoding: "utf8" });

describe("cli --shout", () => {
  it("uppercases the default greeting", () => {
    expect(run("--shout")).toBe("HELLO NIGHT\n");
  });

  it("uppercases a given name", () => {
    expect(run("--shout", "milan")).toBe("HELLO MILAN\n");
  });

  it("combines with --json", () => {
    expect(run("--shout", "--json")).toBe('{"greeting":"HELLO NIGHT"}\n');
  });

  it("leaves output unchanged without --shout", () => {
    expect(run()).toBe("hello night\n");
  });
});
