import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-074 config list", () => {
  it("says when nothing is configured", () => {
    expect(run(freshHome(), "17:00", "config", "list")).toEqual([0, "no config set\n", ""]);
  });

  it("prints set keys in a fixed order: name, then team", () => {
    const both = seed([
      ["17:00", "config", "set", "team", "night", "ops"],
      ["17:00", "config", "set", "name", "Milan"],
    ]);
    expect(run(both, "17:00", "config", "list")).toEqual([0, "name = Milan\nteam = night ops\n", ""]);
    expect(run(seed([["17:00", "config", "set", "team", "ops"]]), "17:00", "config", "list")[1]).toBe("team = ops\n");
  });
});
