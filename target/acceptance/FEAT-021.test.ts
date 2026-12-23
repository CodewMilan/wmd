import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

const COMMANDS = ["start", "note", "status", "end", "report", "list", "undo", "stats", "export"];

describe("FEAT-021 nightkit help", () => {
  for (const flag of ["help", "--help"]) {
    it(`prints usage for ${flag}`, () => {
      const result = nk(freshHome(), at("17:00"), flag);
      expect(result.code).toBe(0);
      expect(result.out.startsWith("usage: nightkit <command> [options]\n")).toBe(true);
      for (const command of COMMANDS) {
        expect(result.out).toContain(`nightkit ${command}`);
      }
    });
  }
});
