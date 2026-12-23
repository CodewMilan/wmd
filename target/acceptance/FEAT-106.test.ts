import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-106 whoami --json", () => {
  it("uses null for settings that are not configured", () => {
    expect(run(freshHome(), "17:00", "whoami", "--json")).toEqual([0, '{"name":null,"team":null}\n', ""]);
  });

  it("prints the configured name and team", () => {
    const home = seed([
      ["17:00", "config", "set", "name", "Milan"],
      ["17:00", "config", "set", "team", "night", "ops"],
    ]);
    expect(run(home, "17:00", "whoami", "--json")).toEqual([0, '{"name":"Milan","team":"night ops"}\n', ""]);
  });
});
