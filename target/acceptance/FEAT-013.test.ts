import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

describe("FEAT-013 note tags", () => {
  it("stores lowercase, de-duplicated tags from --tag", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("17:10"), "note", "--tag", "Deploy", "deployed", "api", "--tag", "db", "--tag", "deploy");
    expect(result.out).toBe("noted (1)\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({
      notes: [{ at: at("17:10"), text: "deployed api", tags: ["deploy", "db"] }],
    });
  });

  it("rejects --tag without a value", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    const result = nk(home, at("17:10"), "note", "paged", "--tag");
    expect(result.code).toBe(2);
    expect(result.err).toBe("tag value required\n");
  });

  it("shows tags in the markdown report", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "--tag", "deploy", "--tag", "db", "deployed api");
    nk(home, at("17:20"), "note", "coffee");
    const out = nk(home, at("18:00"), "report").out;
    expect(out).toContain("- 17:10 deployed api #deploy #db\n");
    expect(out).toContain("- 17:20 coffee\n");
  });
});
