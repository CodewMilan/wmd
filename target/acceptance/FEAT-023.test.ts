import { describe, expect, it } from "vitest";
import { at, freshHome, nk, writeRawShiftFile } from "./helpers.ts";

describe("FEAT-023 corrupt shift files", () => {
  it("skips a corrupt file, warns on stderr, and keeps working", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    writeRawShiftFile(home, "broken.json", "{ not json");
    const result = nk(home, at("18:00"), "list");
    expect(result.code).toBe(0);
    expect(result.out).toBe("shift-20261223-1700  0 notes  open\n");
    expect(result.err).toBe("skipped corrupt shift file: broken.json\n");
  });

  it("ignores files that are not .json", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    writeRawShiftFile(home, "notes.txt", "scratch");
    const result = nk(home, at("18:00"), "list");
    expect(result.out).toBe("shift-20261223-1700  0 notes  open\n");
    expect(result.err).toBe("");
  });
});
