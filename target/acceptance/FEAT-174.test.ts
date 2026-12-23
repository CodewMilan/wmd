import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-174 list --on", () => {
  const home = script(`
    2026-12-22T21:00:00.000Z start
    2026-12-22T23:00:00.000Z end
    04:00 start
  `);

  it("keeps shifts that started on that UTC day", () => {
    expect(run(home, "05:00", "list", "--on", "2026-12-22")).toEqual([0, "shift-20261222-2100  0 notes  ended\n", ""]);
    expect(run(home, "05:00", "list", "--on", "2026-12-01")).toEqual([0, "no shifts match\n", ""]);
  });

  it("rejects a bad or missing date", () => {
    expect(run(home, "05:00", "list", "--on", "22-12-2026")).toEqual([2, "", "invalid --on value\n"]);
    expect(run(home, "05:00", "list", "--on")).toEqual([2, "", "invalid --on value\n"]);
  });
});
