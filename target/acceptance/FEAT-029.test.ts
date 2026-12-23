import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

describe("FEAT-029 nightkit tags", () => {
  it("says when there are no tags", () => {
    const home = freshHome();
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "untagged");
    const result = nk(home, at("18:00"), "tags");
    expect(result.code).toBe(0);
    expect(result.out).toBe("no tags yet\n");
  });

  it("counts tags across shifts, most used first, then by name", () => {
    const home = freshHome();
    nk(home, at("13:00"), "start");
    nk(home, at("13:10"), "note", "--tag", "deploy", "--tag", "db", "one");
    nk(home, at("13:20"), "note", "--tag", "deploy", "two");
    nk(home, at("14:00"), "end");
    nk(home, at("17:00"), "start");
    nk(home, at("17:10"), "note", "--tag", "api", "--tag", "deploy", "three");
    expect(nk(home, at("18:00"), "tags").out).toBe("deploy  3\napi  1\ndb  1\n");
  });
});
