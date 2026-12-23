import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { freshHome, run } from "./helpers.ts";

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string };

describe("FEAT-073 version --json", () => {
  it.each(["version", "--version"])("prints name and version as JSON for %s", (command) => {
    expect(run(freshHome(), "17:00", command, "--json")).toEqual([0, `${JSON.stringify({ name: "nightkit", version })}\n`, ""]);
  });
});
