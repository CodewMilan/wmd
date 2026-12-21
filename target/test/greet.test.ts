import { describe, expect, it } from "vitest";
import { greet } from "../src/greet.ts";

describe("greet", () => {
  it("greets night by default", () => {
    expect(greet()).toBe("hello night");
  });

  it("greets a given name", () => {
    expect(greet("milan")).toBe("hello milan");
  });
});
