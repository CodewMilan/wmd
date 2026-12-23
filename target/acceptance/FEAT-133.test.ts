import { describe, expect, it } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

describe("FEAT-133 nightkit words", () => {
  it("lists the five most used words of four letters or more", () => {
    const home = script(`
      03:00 start
      03:01 note "Restarted the queue worker"
      03:02 note "queue backed up again, restarted worker"
      03:03 note "queue drained"
      03:04 note "zeta alpha beta"
    `);
    expect(run(home, "04:00", "words")).toEqual([
      0,
      "queue  3\nrestarted  2\nworker  2\nagain  1\nalpha  1\n",
      "",
    ]);
  });

  it("says when there are no words", () => {
    expect(run(freshHome(), "04:00", "words")).toEqual([0, "no words yet\n", ""]);
  });
});
