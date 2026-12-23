import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

function endedAndOpen(): string {
  const home = freshHome();
  nk(home, at("13:00"), "start");
  nk(home, at("13:10"), "note", "old");
  nk(home, at("14:00"), "end");
  nk(home, at("17:00"), "start");
  return home;
}

describe("FEAT-044 nightkit archive", () => {
  it("moves an ended shift into the archive folder", () => {
    const home = endedAndOpen();
    const before = readShiftFile(home, "shift-20261223-1300");
    const result = nk(home, at("18:00"), "archive", "shift-20261223-1300");
    expect(result.code).toBe(0);
    expect(result.out).toBe("archived shift-20261223-1300\n");
    expect(readShiftFile(home, "shift-20261223-1300")).toBeNull();
    const archived = join(home, "archive", "shift-20261223-1300.json");
    expect(existsSync(archived)).toBe(true);
    expect(JSON.parse(readFileSync(archived, "utf8"))).toEqual(before);
    expect(nk(home, at("18:00"), "list").out).toBe("shift-20261223-1700  0 notes  open\n");
  });

  it("refuses the open shift and unknown ids", () => {
    const open = nk(endedAndOpen(), at("18:00"), "archive", "shift-20261223-1700");
    expect(open.code).toBe(1);
    expect(open.err).toBe("cannot archive an open shift\n");
    const unknown = nk(endedAndOpen(), at("18:00"), "archive", "shift-20990101-0000");
    expect(unknown.code).toBe(1);
    expect(unknown.err).toBe("unknown shift: shift-20990101-0000\n");
  });

  it("requires an id", () => {
    const result = nk(endedAndOpen(), at("18:00"), "archive");
    expect(result.code).toBe(2);
    expect(result.err).toBe("id required\n");
  });
});
