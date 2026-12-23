import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-181 search --since", () => {
  const home = script(`
    08:00 start
    08:10 note "deploy started"
    08:40 note "deploy finished"
  `);

  it("keeps matches at or after the timestamp", () => {
    expect(run(home, "09:00", "search", "deploy", "--since", "2026-12-23T08:40:00.000Z")).toEqual([
      0,
      "shift-20261223-0800  08:40  deploy finished\n",
      "",
    ]);
  });

  it("rejects a bad timestamp", () => {
    expect(run(home, "09:00", "search", "deploy", "--since", "later")).toEqual([2, "", "invalid --since value\n"]);
  });
});
