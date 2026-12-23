import { describe, expect, it } from "vitest";
import { run, seed } from "./helpers.ts";

describe("FEAT-112 nightkit urgent", () => {
  it("lists severity 1 notes across shifts", () => {
    const home = seed([
      ["13:00", "start"],
      ["13:10", "note", "--sev", "1", "disk full"],
      ["13:20", "note", "--sev", "2", "disk at 80%"],
      ["14:00", "end"],
      ["17:00", "start"],
      ["17:10", "note", "--sev", "1", "db down"],
    ]);
    expect(run(home, "18:00", "urgent")).toEqual([
      0,
      "shift-20261223-1300  13:10  disk full\nshift-20261223-1700  17:10  db down\n",
      "",
    ]);
  });

  it("says when nothing is urgent", () => {
    expect(run(seed([["17:00", "start"], ["17:10", "note", "--sev", "2", "meh"]]), "18:00", "urgent")).toEqual([
      0,
      "no urgent notes\n",
      "",
    ]);
  });
});
