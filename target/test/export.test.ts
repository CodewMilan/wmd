import { describe, expect, it } from "vitest";
import { csvField } from "../src/export.ts";

describe("csvField", () => {
  it("leaves plain values alone", () => {
    expect(csvField("plain text")).toBe("plain text");
    expect(csvField("")).toBe("");
  });

  it("quotes commas, quotes and newlines", () => {
    expect(csvField("a,b")).toBe('"a,b"');
    expect(csvField('say "hi"')).toBe('"say ""hi"""');
    expect(csvField("a\nb")).toBe('"a\nb"');
  });
});
