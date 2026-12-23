import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-097 nightkit links", () => {
  it("lists linked notes across shifts, oldest first", () => {
    const home = seed([
      ["13:00", "start"],
      ["13:10", "note", "--link", "https://status.example/1", "status page"],
      ["14:00", "end"],
      ["17:00", "start"],
      ["17:05", "note", "no link here"],
      ["17:10", "note", "--link", "http://grafana.local/d/9", "dashboard"],
    ]);
    expect(run(home, "18:00", "links")).toEqual([
      0,
      "shift-20261223-1300  13:10  https://status.example/1  status page\nshift-20261223-1700  17:10  http://grafana.local/d/9  dashboard\n",
      "",
    ]);
  });

  it("says when there are no links", () => {
    expect(run(seed([["17:00", "start"], ["17:05", "note", "plain"]]), "18:00", "links")).toEqual([0, "no links\n", ""]);
  });
});
