import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile, writeRawShiftFile } from "./helpers.ts";

function archivedOne(): string {
  const home = freshHome();
  nk(home, at("13:00"), "start");
  nk(home, at("13:10"), "note", "old");
  nk(home, at("14:00"), "end");
  nk(home, at("15:00"), "archive", "shift-20261223-1300");
  return home;
}

describe("FEAT-045 nightkit restore", () => {
  it("moves an archived shift back", () => {
    const home = archivedOne();
    const result = nk(home, at("18:00"), "restore", "shift-20261223-1300");
    expect(result.code).toBe(0);
    expect(result.out).toBe("restored shift-20261223-1300\n");
    expect(readShiftFile(home, "shift-20261223-1300")).toMatchObject({ notes: [{ text: "old" }] });
    expect(existsSync(join(home, "archive", "shift-20261223-1300.json"))).toBe(false);
  });

  it("fails for a shift that is not archived", () => {
    const result = nk(archivedOne(), at("18:00"), "restore", "shift-20990101-0000");
    expect(result.code).toBe(1);
    expect(result.err).toBe("not archived: shift-20990101-0000\n");
  });

  it("will not overwrite an existing shift", () => {
    const home = archivedOne();
    writeRawShiftFile(
      home,
      "shift-20261223-1300.json",
      `${JSON.stringify({ id: "shift-20261223-1300", startedAt: at("13:00"), endedAt: at("14:00"), notes: [] }, null, 2)}\n`,
    );
    const result = nk(home, at("18:00"), "restore", "shift-20261223-1300");
    expect(result.code).toBe(1);
    expect(result.err).toBe("shift already exists: shift-20261223-1300\n");
    expect(existsSync(join(home, "archive", "shift-20261223-1300.json"))).toBe(true);
  });

  it("requires an id", () => {
    const result = nk(archivedOne(), at("18:00"), "restore");
    expect(result.code).toBe(2);
    expect(result.err).toBe("id required\n");
  });
});
