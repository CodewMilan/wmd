import { describe, expect, it } from "vitest";
import { at, readShiftFile, run, seed } from "./helpers.ts";

const oneOpenIncident = () => seed([["17:00", "start"], ["17:10", "incident", "open", "db down"]]);

describe("FEAT-102 incident ack", () => {
  it("acknowledges an open incident once and shows it in the list", () => {
    const home = oneOpenIncident();
    expect(run(home, "17:15", "incident", "ack", "1")).toEqual([0, "incident 1 acknowledged\n", ""]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ incidents: [{ ackedAt: at("17:15") }] });
    expect(run(home, "17:16", "incident", "ack", "1")).toEqual([1, "", "incident 1 already acknowledged\n"]);
    expect(run(home, "17:20", "incidents")[1]).toBe("#1 open since 17:10 (acked 17:15) · db down\n");
  });

  it("refuses closed incidents and bad numbers", () => {
    const home = seed([["17:30", "incident", "close", "1"]], oneOpenIncident());
    expect(run(home, "17:40", "incident", "ack", "1")).toEqual([1, "", "incident 1 already closed\n"]);
    expect(run(home, "17:40", "incident", "ack", "5")).toEqual([2, "", "no incident 5\n"]);
    expect(run(home, "17:40", "incident", "ack")).toEqual([2, "", "incident number required\n"]);
  });
});
