import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string };

describe("FEAT-022 nightkit version", () => {
  for (const flag of ["version", "--version"]) {
    it(`prints the package version for ${flag}`, () => {
      const result = nk(freshHome(), at("17:00"), flag);
      expect(result.code).toBe(0);
      expect(result.out).toBe(`nightkit ${pkg.version}\n`);
    });
  }
});
