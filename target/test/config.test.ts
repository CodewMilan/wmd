import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "../acceptance/helpers.ts";

describe("config", () => {
  it("keeps the other key when setting one", () => {
    const home = freshHome();
    nk(home, at("17:00"), "config", "set", "name", "Milan");
    nk(home, at("17:00"), "config", "set", "team", "ops");
    nk(home, at("17:00"), "config", "set", "name", "Ana");
    const raw = readFileSync(join(home, "config.json"), "utf8");
    expect(raw).toBe(`${JSON.stringify({ name: "Ana", team: "ops" }, null, 2)}\n`);
  });
});
