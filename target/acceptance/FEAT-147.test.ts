import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { run, script, writeRawShiftFile } from "./helpers.ts";

describe("FEAT-147 doctor --fix", () => {
  it("moves corrupt files into a quarantine folder", () => {
    const home = script("07:00 start");
    writeRawShiftFile(home, "garbled.json", "{{{");
    writeRawShiftFile(home, "half.json", '{"id":');
    expect(run(home, "08:00", "doctor", "--fix")).toEqual([0, "quarantined 2 files\n", ""]);
    expect(existsSync(join(home, "corrupt", "garbled.json"))).toBe(true);
    expect(existsSync(join(home, "shifts", "half.json"))).toBe(false);
    expect(run(home, "08:01", "doctor")[0]).toBe(0);
  });

  it("does nothing on a healthy home", () => {
    expect(run(script("07:00 start"), "08:00", "doctor", "--fix")).toEqual([0, "quarantined 0 files\n", ""]);
  });
});
