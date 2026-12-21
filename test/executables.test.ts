import { describe, expect, it } from "vitest";
import { resolveExecutable } from "../src/executables.ts";

describe("resolveExecutable", () => {
  it("returns an absolute git path", () => {
    const gitPath = resolveExecutable("git");
    expect(gitPath.startsWith("/")).toBe(true);
    expect(gitPath.endsWith("/git")).toBe(true);
  });
});
