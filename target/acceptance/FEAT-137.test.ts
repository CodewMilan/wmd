import { describe, expect, it } from "vitest";
import { at, freshHome, run, script } from "./helpers.ts";

describe("FEAT-137 incidents --json", () => {
  it("prints the latest shift's incidents as stored", () => {
    const home = script(`
      06:00 start
      06:10 incident open "queue stuck"
      06:40 incident close 1
    `);
    expect(JSON.parse(run(home, "07:00", "incidents", "--json")[1])).toEqual([
      { title: "queue stuck", openedAt: at("06:10"), closedAt: at("06:40") },
    ]);
  });

  it("prints an empty array, or fails with no shifts", () => {
    expect(run(script("06:00 start"), "07:00", "incidents", "--json")).toEqual([0, "[]\n", ""]);
    expect(run(freshHome(), "07:00", "incidents", "--json")).toEqual([1, "", "no shifts yet\n"]);
  });
});
