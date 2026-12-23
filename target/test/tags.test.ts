import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { runTags } from "../src/tags.ts";

function homeWith(tagsPerNote: string[][]): string {
  const home = mkdtempSync(join(tmpdir(), "nk-tags-"));
  mkdirSync(join(home, "shifts"));
  const shift = {
    id: "shift-20260101-1000",
    startedAt: "2026-01-01T10:00:00.000Z",
    endedAt: null,
    notes: tagsPerNote.map((tags, i) => ({ at: "2026-01-01T10:00:00.000Z", text: `n${i}`, tags })),
  };
  writeFileSync(join(home, "shifts", `${shift.id}.json`), JSON.stringify(shift));
  return home;
}

function capture(): () => string {
  let out = "";
  vi.spyOn(process.stdout, "write").mockImplementation((chunk: string | Uint8Array) => {
    out += String(chunk);
    return true;
  });
  return () => out;
}

describe("runTags", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    delete process.env.NIGHTKIT_HOME;
  });

  it("reports no tags", () => {
    process.env.NIGHTKIT_HOME = homeWith([[]]);
    const out = capture();
    expect(runTags()).toBe(0);
    expect(out()).toBe("no tags yet\n");
  });

  it("sorts by count then name", () => {
    process.env.NIGHTKIT_HOME = homeWith([["b", "a"], ["c", "c2"], ["c"]]);
    const out = capture();
    expect(runTags()).toBe(0);
    expect(out()).toBe("c  2\na  1\nb  1\nc2  1\n");
  });

  it("prints counts as JSON with --json", () => {
    process.env.NIGHTKIT_HOME = homeWith([["b", "a"], ["b"]]);
    const out = capture();
    expect(runTags(["--json"])).toBe(0);
    expect(out()).toBe('[{"tag":"b","count":2},{"tag":"a","count":1}]\n');
  });
});
