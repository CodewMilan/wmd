import { describe, expect, it } from "vitest";
import { freshHome, run, seed, writeRawShiftFile } from "./helpers.ts";

describe("FEAT-116 doctor --json", () => {
  it("reports a healthy home as JSON with exit 0", () => {
    const home = seed([["13:00", "start"], ["14:00", "end"], ["17:00", "start"]]);
    expect(run(home, "18:00", "doctor", "--json")).toEqual([
      0,
      `${JSON.stringify({ home, shifts: 2, open: 1, corrupt: 0, ok: true })}\n`,
      "",
    ]);
  });

  it("reports problems as JSON with exit 1", () => {
    const home = freshHome();
    writeRawShiftFile(home, "broken.json", "{ nope");
    const [code, out] = run(home, "18:00", "doctor", "--json");
    expect(code).toBe(1);
    expect(JSON.parse(out)).toEqual({ home, shifts: 0, open: 0, corrupt: 1, ok: false });
  });
});
