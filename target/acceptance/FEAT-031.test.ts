import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-031 nightkit whoami", () => {
  it("is anonymous without a configured name", () => {
    const result = nk(freshHome(), at("17:00"), "whoami");
    expect(result.code).toBe(0);
    expect(result.out).toBe("anonymous\n");
  });

  it("prints the name, and the team when set", () => {
    const home = freshHome();
    nk(home, at("17:00"), "config", "set", "name", "Milan");
    expect(nk(home, at("17:00"), "whoami").out).toBe("Milan\n");
    nk(home, at("17:00"), "config", "set", "team", "night", "ops");
    expect(nk(home, at("17:00"), "whoami").out).toBe("Milan (night ops)\n");
  });
});
