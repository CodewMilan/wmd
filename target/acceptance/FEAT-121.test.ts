import { describe, expect, it } from "vitest";
import { run, script } from "./helpers.ts";

describe("FEAT-121 list --reverse", () => {
  it("lists newest first", () => {
    const home = script(`
      06:00 start
      07:00 end
      08:00 start
      08:20 note hi
    `);
    expect(run(home, "09:00", "list", "--reverse")).toEqual([
      0,
      "shift-20261223-0800  1 note  open\nshift-20261223-0600  0 notes  ended\n",
      "",
    ]);
  });
});
