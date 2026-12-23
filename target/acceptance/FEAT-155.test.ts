import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-155 mentions --json", () => {
  it("prints mention counts as JSON", () => {
    const home = script(`
      03:00 start
      03:05 note "paged @bo and @Ana"
      03:10 note "@ana again"
    `);
    expect(run(home, "04:00", "mentions", "--json")).toEqual([
      0,
      '[{"name":"ana","count":2},{"name":"bo","count":1}]\n',
      "",
    ]);
    expect(run(freshHome(), "04:00", "mentions", "--json")).toEqual([0, "[]\n", ""]);
  });
});
