import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

const incoming = [
  { id: "shift-20261222-2200", startedAt: "2026-12-22T22:00:00.000Z", endedAt: "2026-12-22T23:00:00.000Z", notes: [] },
  {
    id: "shift-20261223-1700",
    startedAt: at("17:00"),
    endedAt: at("18:00"),
    notes: [{ at: at("17:10"), text: "from elsewhere", tags: [] }],
  },
];

function importFile(home: string, contents: string): string {
  const path = join(home, "incoming.json");
  writeFileSync(path, contents, "utf8");
  return path;
}

describe("FEAT-035 nightkit import", () => {
  it("imports new shifts and skips ids that already exist", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:05"), "note", "local");
    const result = nk(home, at("18:30"), "import", importFile(home, JSON.stringify(incoming)));
    expect(result.code).toBe(0);
    expect(result.out).toBe("imported 1, skipped 1\n");
    expect(readShiftFile(home, "shift-20261222-2200")).toEqual(incoming[0]);
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ notes: [{ text: "local" }] });
  });

  it("requires a file argument", () => {
    const result = nk(freshHome(), at("17:00"), "import");
    expect(result.code).toBe(2);
    expect(result.err).toBe("import file required\n");
  });

  it("rejects missing, malformed or invalid files without writing anything", () => {
    for (const contents of ["{ nope", JSON.stringify({ id: "x" }), JSON.stringify([{ id: "bad", notes: [] }])]) {
      const home = freshHome();
      const result = nk(home, at("17:00"), "import", importFile(home, contents));
      expect(result.code).toBe(2);
      expect(result.err).toBe("invalid import file\n");
      expect(nk(home, at("17:00"), "list").out).toBe("no shifts yet\n");
    }
    const home = freshHome();
    const missing = nk(home, at("17:00"), "import", join(home, "does-not-exist.json"));
    expect(missing.code).toBe(2);
    expect(missing.err).toBe("invalid import file\n");
  });
});
