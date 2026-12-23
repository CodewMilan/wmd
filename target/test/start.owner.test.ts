import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { runConfig } from "../src/config.ts";
import { runStart } from "../src/start.ts";

const ID = "shift-20261223-1700";

describe("start owner", () => {
  let home: string;
  beforeEach(() => {
    home = mkdtempSync(join(tmpdir(), "nk-start-"));
    process.env.NIGHTKIT_HOME = home;
    process.env.NIGHTKIT_NOW = "2026-12-23T17:00:00.000Z";
  });
  afterEach(() => {
    delete process.env.NIGHTKIT_HOME;
    delete process.env.NIGHTKIT_NOW;
  });

  const shift = () => JSON.parse(readFileSync(join(home, "shifts", `${ID}.json`), "utf8"));

  it("records the configured name as owner", () => {
    runConfig(["set", "name", "Milan"]);
    runStart();
    expect(shift().owner).toBe("Milan");
  });

  it("omits owner without a name", () => {
    runStart();
    expect(Object.hasOwn(shift(), "owner")).toBe(false);
  });

  it("omits owner for a blank name", () => {
    runConfig(["set", "name", "   "]);
    runStart();
    expect(Object.hasOwn(shift(), "owner")).toBe(false);
  });
});
