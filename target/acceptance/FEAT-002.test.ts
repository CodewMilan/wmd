import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-002 --shout", () => {
  const home = freshHome();

  it("uppercases the default greeting", () => {
    expect(nk(home, at("17:00"), "--shout").out).toBe("HELLO NIGHT\n");
  });

  it("uppercases a given name", () => {
    expect(nk(home, at("17:00"), "--shout", "milan").out).toBe("HELLO MILAN\n");
  });

  it("combines with --json", () => {
    expect(nk(home, at("17:00"), "--shout", "--json").out).toBe('{"greeting":"HELLO NIGHT"}\n');
  });

  it("leaves the default greeting lowercase", () => {
    expect(nk(home, at("17:00")).out).toBe("hello night\n");
  });
});
