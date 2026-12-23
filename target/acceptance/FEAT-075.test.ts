import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { at, freshHome, readShiftFile, run, seed } from "./helpers.ts";

describe("FEAT-075 config unset", () => {
  it("removes a key, and start stops recording the owner", () => {
    const home = seed([
      ["17:00", "config", "set", "name", "Milan"],
      ["17:00", "config", "set", "team", "ops"],
    ]);
    expect(run(home, "17:00", "config", "unset", "name")).toEqual([0, "unset name\n", ""]);
    expect(JSON.parse(readFileSync(join(home, "config.json"), "utf8"))).toEqual({ team: "ops" });
    expect(run(home, "17:00", "config", "get", "name")).toEqual([1, "", "name is not set\n"]);
    expect(run(home, "17:00", "config", "unset", "name")).toEqual([1, "", "name is not set\n"]);
    run(home, "17:05", "start");
    expect(readShiftFile(home, "shift-20261223-1705")).toEqual({
      id: "shift-20261223-1705",
      startedAt: at("17:05"),
      endedAt: null,
      notes: [],
    });
  });

  it("rejects unknown and missing keys", () => {
    expect(run(freshHome(), "17:00", "config", "unset", "color")).toEqual([2, "", "unknown config key: color\n"]);
    expect(run(freshHome(), "17:00", "config", "unset")).toEqual([2, "", "usage: nightkit config get|set <key> [value]\n"]);
  });
});
