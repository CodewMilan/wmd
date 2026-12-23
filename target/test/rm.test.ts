import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { runRm } from "../src/rm.ts";
import { loadShift, saveShift } from "../src/store.ts";

function setup(): void {
  process.env.NIGHTKIT_HOME = mkdtempSync(join(tmpdir(), "nk-rm-"));
  saveShift({
    id: "shift-20261223-1700",
    startedAt: "2026-12-23T17:00:00.000Z",
    endedAt: null,
    notes: ["one", "two", "three"].map((text) => ({ at: "2026-12-23T17:10:00.000Z", text, tags: [] })),
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  delete process.env.NIGHTKIT_HOME;
});

describe("runRm", () => {
  it("removes the numbered note and keeps the order", () => {
    setup();
    const out = vi.spyOn(process.stdout, "write").mockImplementation(() => true);
    expect(runRm(["2"])).toBe(0);
    expect(out).toHaveBeenCalledWith("removed: two\n");
    expect(loadShift("shift-20261223-1700")?.notes.map((n) => n.text)).toEqual(["one", "three"]);
  });

  it("rejects out-of-range and missing numbers", () => {
    setup();
    const err = vi.spyOn(process.stderr, "write").mockImplementation(() => true);
    expect(runRm(["4"])).toBe(2);
    expect(err).toHaveBeenCalledWith("no note 4\n");
    expect(runRm([])).toBe(2);
    expect(err).toHaveBeenCalledWith("note number required\n");
  });
});
