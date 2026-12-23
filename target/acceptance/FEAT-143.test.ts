import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-143 summary --json", () => {
  it("prints the overview counts as JSON", () => {
    const home = script(`
      09:00 start
      09:05 note one
      09:10 incident open boom
      09:20 incident open bang
      09:30 incident close 1
      10:00 handoff Kai
    `);
    expect(JSON.parse(run(home, "11:00", "summary", "--json")[1])).toEqual({
      shifts: 1,
      notes: 1,
      incidents: 2,
      openIncidents: 1,
      handoffs: 1,
    });
    expect(run(freshHome(), "11:00", "summary", "--json")[1]).toBe(
      '{"shifts":0,"notes":0,"incidents":0,"openIncidents":0,"handoffs":0}\n',
    );
  });
});
