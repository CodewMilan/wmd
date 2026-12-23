import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

const USAGE = "usage: nightkit config get|set <key> [value]\n";

describe("FEAT-030 nightkit config", () => {
  it("sets and gets the name and team", () => {
    const home = freshHome();
    expect(nk(home, at("17:00"), "config", "set", "name", "Milan").out).toBe("name = Milan\n");
    expect(nk(home, at("17:00"), "config", "set", "team", "night", "ops").out).toBe("team = night ops\n");
    expect(nk(home, at("17:00"), "config", "get", "name").out).toBe("Milan\n");
    expect(nk(home, at("17:00"), "config", "get", "team").out).toBe("night ops\n");
    expect(JSON.parse(readFileSync(join(home, "config.json"), "utf8"))).toEqual({ name: "Milan", team: "night ops" });
  });

  it("fails for a key that is not set", () => {
    const result = nk(freshHome(), at("17:00"), "config", "get", "team");
    expect(result.code).toBe(1);
    expect(result.err).toBe("team is not set\n");
  });

  it("rejects unknown keys", () => {
    for (const args of [
      ["set", "color", "red"],
      ["get", "color"],
    ]) {
      const result = nk(freshHome(), at("17:00"), "config", ...args);
      expect(result.code).toBe(2);
      expect(result.err).toBe("unknown config key: color\n");
    }
  });

  it("prints usage for a malformed call", () => {
    for (const args of [[], ["set", "name"], ["get"], ["delete", "name"]]) {
      const result = nk(freshHome(), at("17:00"), "config", ...args);
      expect(result.code).toBe(2);
      expect(result.err).toBe(USAGE);
    }
  });
});
