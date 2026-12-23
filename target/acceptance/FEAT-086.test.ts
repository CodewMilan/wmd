import { describe, expect, it } from "vitest";
import { freshHome, run } from "./helpers.ts";

const WAVE_THREE = ["handoff", "handoffs", "incident", "incidents", "weekly", "average", "busiest", "tail", "idle", "now"];

describe("FEAT-086 help covers the newer commands", () => {
  const usageLines = run(freshHome(), "17:00", "help")[1].split("\n").map((line) => line.trimStart());

  it.each(WAVE_THREE)("has a usage line for nightkit %s", (command) => {
    expect(usageLines.some((line) => line.startsWith(`nightkit ${command}`))).toBe(true);
  });
});
