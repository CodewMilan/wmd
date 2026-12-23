import { describe, expect, it } from "vitest";
import { at, freshHome, readShiftFile, run, seed } from "./helpers.ts";

const oneIncident = () => seed([["17:00", "start"], ["17:10", "incident", "open", "db down"]]);

describe("FEAT-062 nightkit incident close", () => {
  it("closes an incident once and reports how long it ran", () => {
    const home = oneIncident();
    expect(run(home, "17:35", "incident", "close", "1")).toEqual([0, "incident 1 closed after 0h 25m\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      incidents: [{ title: "db down", openedAt: at("17:10"), closedAt: at("17:35") }],
    });
    expect(run(home, "17:40", "incident", "close", "1")).toEqual([1, "", "incident 1 already closed\n"]);
  });

  it("rejects a bad or missing incident number", () => {
    for (const n of ["0", "2", "x"]) {
      expect(run(oneIncident(), "17:40", "incident", "close", n)).toEqual([2, "", `no incident ${n}\n`]);
    }
    expect(run(oneIncident(), "17:40", "incident", "close")).toEqual([2, "", "incident number required\n"]);
  });

  it("needs an open shift", () => {
    expect(run(freshHome(), "17:00", "incident", "close", "1")).toEqual([1, "", "no open shift\n"]);
  });
});
