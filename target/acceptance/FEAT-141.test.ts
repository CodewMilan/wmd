import { describe, expect, it } from "vitest";
import { at, run, script } from "./helpers.ts";

describe("FEAT-141 links --json", () => {
  it("prints linked notes as JSON", () => {
    const home = script(`
      20:00 start
      20:10 note --link https://runbook.example/db "db runbook"
      20:20 note unlinked
    `);
    expect(JSON.parse(run(home, "21:00", "links", "--json")[1])).toEqual([
      { shift: "shift-20261223-2000", at: at("20:10"), url: "https://runbook.example/db", text: "db runbook" },
    ]);
    expect(run(script("20:00 start"), "21:00", "links", "--json")).toEqual([0, "[]\n", ""]);
  });
});
