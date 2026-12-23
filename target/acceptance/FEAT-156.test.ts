import { describe, expect, it } from "vitest";
import { at, freshHome, run, script } from "./helpers.ts";

describe("FEAT-156 tail --json", () => {
  const home = script(`
    05:00 start
    05:01 note a
    05:02 note b
    05:03 note c
  `);

  it("prints the latest shift's last notes as JSON", () => {
    expect(JSON.parse(run(home, "06:00", "tail", "2", "--json")[1])).toEqual([
      { at: at("05:02"), text: "b" },
      { at: at("05:03"), text: "c" },
    ]);
    expect(JSON.parse(run(home, "06:00", "tail", "--json")[1])).toHaveLength(3);
  });

  it("keeps the usual errors", () => {
    expect(run(freshHome(), "06:00", "tail", "--json")).toEqual([1, "", "no shifts yet\n"]);
  });
});
