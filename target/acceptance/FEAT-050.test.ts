import { describe, expect, it } from "vitest";
import { at, freshHome, nk, readShiftFile } from "./helpers.ts";

function openWithNote(): string {
  const home = freshHome();
  nk(home, at("17:00"), "start");
  nk(home, at("17:10"), "note", "deployed api");
  return home;
}

describe("FEAT-050 end --at", () => {
  it("backdates the end and summarizes up to that time", () => {
    const home = openWithNote();
    const result = nk(home, at("19:00"), "end", "--at", "18:00");
    expect(result.code).toBe(0);
    expect(result.out).toBe("ended shift-20261223-1700 · 1 note · 1h 00m\n");
    expect(readShiftFile(home, "shift-20261223-1700")).toMatchObject({ endedAt: at("18:00") });
  });

  it("refuses an end before the last entry", () => {
    const result = nk(openWithNote(), at("19:00"), "end", "--at", "17:05");
    expect(result.code).toBe(2);
    expect(result.err).toBe("end time before last entry\n");
  });

  it("refuses an end in the future", () => {
    const result = nk(openWithNote(), at("19:00"), "end", "--at", "19:30");
    expect(result.code).toBe(2);
    expect(result.err).toBe("end time in the future\n");
  });

  it("rejects a malformed time", () => {
    const result = nk(openWithNote(), at("19:00"), "end", "--at", "6pm");
    expect(result.code).toBe(2);
    expect(result.err).toBe("invalid --at value\n");
  });
});
