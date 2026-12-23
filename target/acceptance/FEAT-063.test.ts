import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

describe("FEAT-063 nightkit incidents", () => {
  it("fails with no shifts and says when there are no incidents", () => {
    expect(run(freshHome(), "17:00", "incidents")).toEqual([1, "", "no shifts yet\n"]);
    expect(run(seed([["17:00", "start"]]), "18:00", "incidents")).toEqual([0, "no incidents\n", ""]);
  });

  it("lists the latest shift's incidents with their state", () => {
    const home = seed([
      ["17:00", "start"],
      ["17:10", "incident", "open", "db down"],
      ["17:30", "incident", "open", "cert expired"],
      ["17:55", "incident", "close", "2"],
    ]);
    expect(run(home, "18:00", "incidents")).toEqual([
      0,
      "#1 open since 17:10 · db down\n#2 closed 17:30-17:55 (0h 25m) · cert expired\n",
      "",
    ]);
  });
});
