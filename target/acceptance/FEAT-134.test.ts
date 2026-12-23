import { describe, expect, it } from "vitest";
import { readShiftFile, run, script } from "./helpers.ts";

const withIncident = () =>
  script(`
    10:00 start
    10:05 incident open "api slow"
  `);

describe("FEAT-134 incident rename", () => {
  it("renames an incident in the open shift", () => {
    const home = withIncident();
    expect(run(home, "10:10", "incident", "rename", "1", "api", "latency", "p99")).toEqual([
      0,
      "incident 1 renamed: api latency p99\n",
      "",
    ]);
    expect(readShiftFile(home, "shift-20261223-1000")).toMatchObject({ incidents: [{ title: "api latency p99" }] });
  });

  it("checks the number and the title", () => {
    expect(run(withIncident(), "10:10", "incident", "rename", "1")).toEqual([2, "", "incident title required\n"]);
    expect(run(withIncident(), "10:10", "incident", "rename", "4", "x")).toEqual([2, "", "no incident 4\n"]);
    expect(run(withIncident(), "10:10", "incident", "rename")).toEqual([2, "", "incident number required\n"]);
  });
});
