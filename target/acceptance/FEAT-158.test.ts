import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-158 average --json", () => {
  it("prints averages over ended shifts as JSON", () => {
    const home = script(`
      01:00 start
      01:10 note x
      01:20 note y
      02:00 end
      03:00 start
      03:05 note z
      03:30 end
      04:00 start
    `);
    expect(run(home, "05:00", "average", "--json")).toEqual([
      0,
      '{"ended":2,"averageMinutes":45,"averageNotes":1.5}\n',
      "",
    ]);
  });

  it("uses nulls when nothing has ended", () => {
    expect(run(freshHome(), "05:00", "average", "--json")[1]).toBe('{"ended":0,"averageMinutes":null,"averageNotes":null}\n');
  });
});
