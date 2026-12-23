import { describe, expect, it } from "vitest";
import { freshHome, run, seed } from "./helpers.ts";

const sixNotes = () => seed([["17:00", "start"], ...[1, 2, 3, 4, 5, 6].map((n) => [`17:0${n}`, "note", `n${n}`])]);
const lines = (...ns: number[]) => ns.map((n) => `17:0${n}  n${n}\n`).join("");

describe("FEAT-078 nightkit tail", () => {
  it("shows the last five notes by default, or the last n", () => {
    const home = sixNotes();
    expect(run(home, "18:00", "tail")).toEqual([0, lines(2, 3, 4, 5, 6), ""]);
    expect(run(home, "18:00", "tail", "2")).toEqual([0, lines(5, 6), ""]);
    expect(run(home, "18:00", "tail", "10")).toEqual([0, lines(1, 2, 3, 4, 5, 6), ""]);
  });

  it("rejects a bad count", () => {
    for (const n of ["0", "-1", "x"]) {
      expect(run(sixNotes(), "18:00", "tail", n)).toEqual([2, "", "n must be a positive integer\n"]);
    }
  });

  it("handles no notes and no shifts", () => {
    expect(run(seed([["17:00", "start"]]), "18:00", "tail")).toEqual([0, "no notes\n", ""]);
    expect(run(freshHome(), "17:00", "tail")).toEqual([1, "", "no shifts yet\n"]);
  });
});
