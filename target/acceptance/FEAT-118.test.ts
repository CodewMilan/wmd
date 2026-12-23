import { describe, expect, it } from "vitest";
import { freshHome, run } from "./helpers.ts";

const WAVE_FOUR = ["checklist", "links", "mentions", "today", "compare", "merge", "mttr", "urgent", "summary"];

describe("FEAT-118 help covers the fourth wave", () => {
  const helpText = run(freshHome(), "17:00", "--help")[1];

  it.each(WAVE_FOUR)("mentions nightkit %s at the start of a line", (command) => {
    expect(helpText).toMatch(new RegExp(`^\\s*nightkit ${command}\\b`, "m"));
  });
});
