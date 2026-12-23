import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-119 list --since", () => {
  const home = script(`
    2026-12-21T09:00:00.000Z start
    2026-12-21T10:00:00.000Z end
    08:00 start
    08:30 end
    12:00 start
  `);

  it("keeps shifts that started at or after the timestamp", () => {
    expect(run(home, "13:00", "list", "--since", "2026-12-23T08:00:00.000Z")).toEqual([
      0,
      "shift-20261223-0800  0 notes  ended\nshift-20261223-1200  0 notes  open\n",
      "",
    ]);
    expect(run(home, "13:00", "list", "--since", "2026-12-24T00:00:00.000Z")).toEqual([0, "no shifts match\n", ""]);
  });

  it("rejects a missing or invalid timestamp", () => {
    expect(run(home, "13:00", "list", "--since", "yesterday")).toEqual([2, "", "invalid --since value\n"]);
    expect(run(home, "13:00", "list", "--since")).toEqual([2, "", "invalid --since value\n"]);
  });
});
