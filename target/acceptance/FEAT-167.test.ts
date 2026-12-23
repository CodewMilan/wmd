import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-167 pins --count", () => {
  it("counts pinned notes across shifts", () => {
    const home = script(`
      11:00 start
      11:01 note --pin keep
      11:02 note plain
      11:03 note --pin also
    `);
    expect(run(home, "12:00", "pins", "--count")).toEqual([0, "2 pinned notes\n", ""]);
    expect(run(freshHome(), "12:00", "pins", "--count")).toEqual([0, "0 pinned notes\n", ""]);
  });
});
