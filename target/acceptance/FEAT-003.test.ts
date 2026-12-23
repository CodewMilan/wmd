import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-003 empty name", () => {
  const home = freshHome();

  it("rejects an empty name with exit code 2", () => {
    const result = nk(home, at("17:00"), "");
    expect(result.code).toBe(2);
    expect(result.err).toBe("name required\n");
    expect(result.out).toBe("");
  });

  it("rejects a whitespace-only name", () => {
    const result = nk(home, at("17:00"), "   ");
    expect(result.code).toBe(2);
    expect(result.err).toBe("name required\n");
  });

  it("still greets a normal name", () => {
    const result = nk(home, at("17:00"), "milan");
    expect(result.code).toBe(0);
    expect(result.out).toBe("hello milan\n");
  });
});
