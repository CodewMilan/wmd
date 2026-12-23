import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { listShifts, loadShift, nowIso, homeDir, openShift, saveShift } from "../src/store.ts";
import { at, freshHome } from "./helpers.ts";

const shift = (id: string, startedAt: string, endedAt: string | null) => ({
  id,
  startedAt,
  endedAt,
  notes: [] as Array<{ at: string; text: string; tags: string[] }>,
});

describe("FEAT-004 shift store", () => {
  afterEach(() => {
    delete process.env.NIGHTKIT_HOME;
    delete process.env.NIGHTKIT_NOW;
  });

  it("reads NIGHTKIT_HOME and NIGHTKIT_NOW at call time", () => {
    const home = freshHome();
    process.env.NIGHTKIT_HOME = home;
    process.env.NIGHTKIT_NOW = at("17:00");
    expect(homeDir()).toBe(home);
    expect(nowIso()).toBe(at("17:00"));
  });

  it("saves a shift as pretty JSON and loads it back", () => {
    process.env.NIGHTKIT_HOME = freshHome();
    const saved = shift("shift-20261223-1700", at("17:00"), null);
    saveShift(saved);
    const path = join(homeDir(), "shifts", "shift-20261223-1700.json");
    expect(existsSync(path)).toBe(true);
    expect(readFileSync(path, "utf8")).toBe(`${JSON.stringify(saved, null, 2)}\n`);
    expect(loadShift("shift-20261223-1700")).toEqual(saved);
  });

  it("returns null for an unknown shift", () => {
    process.env.NIGHTKIT_HOME = freshHome();
    expect(loadShift("shift-20991231-2359")).toBeNull();
  });

  it("lists shifts oldest first and handles an empty home", () => {
    process.env.NIGHTKIT_HOME = freshHome();
    expect(listShifts()).toEqual([]);
    saveShift(shift("shift-20261223-1900", at("19:00"), null));
    saveShift(shift("shift-20261223-1700", at("17:00"), at("18:00")));
    expect(listShifts().map((s) => s.id)).toEqual(["shift-20261223-1700", "shift-20261223-1900"]);
  });

  it("finds the open shift", () => {
    process.env.NIGHTKIT_HOME = freshHome();
    expect(openShift()).toBeNull();
    saveShift(shift("shift-20261223-1700", at("17:00"), at("18:00")));
    expect(openShift()).toBeNull();
    saveShift(shift("shift-20261223-1900", at("19:00"), null));
    expect(openShift()?.id).toBe("shift-20261223-1900");
  });
});
