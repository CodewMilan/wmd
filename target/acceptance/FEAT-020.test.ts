import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-020 nightkit export --csv", () => {
  it("fails when there are no shifts", () => {
    const result = nk(freshHome(), at("17:00"), "export", "--csv");
    expect(result.code).toBe(1);
    expect(result.err).toBe("no shifts yet\n");
  });

  it("exports the latest shift's notes as CSV with quoting", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "--tag", "deploy", "--tag", "db", "deployed api");
    nk(home, at("17:20"), "note", "rollback, then retry");
    nk(home, at("17:30"), "note", 'said "ship it"');
    expect(nk(home, at("18:00"), "export", "--csv").out).toBe(
      [
        "at,text,tags",
        "2026-12-23T17:10:00.000Z,deployed api,deploy;db",
        '2026-12-23T17:20:00.000Z,"rollback, then retry",',
        '2026-12-23T17:30:00.000Z,"said ""ship it""",',
        "",
      ].join("\n"),
    );
  });

  it("requires a format flag", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("18:00"), "export");
    expect(result.code).toBe(2);
    expect(result.err).toBe("export format required: --csv\n");
  });
});
