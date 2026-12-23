import { describe, expect, it } from "vitest";
import { at, freshHome, nk } from "./helpers.ts";

function twoShifts(): string {
  const home = freshHome();
  nk(home, at("13:00"), "start");
  nk(home, at("13:10"), "note", "deployed API");
  nk(home, at("13:20"), "note", "coffee");
  nk(home, at("14:00"), "end");
  nk(home, at("17:00"), "start");
  nk(home, at("17:05"), "note", "api rolled back");
  return home;
}

describe("FEAT-028 nightkit search", () => {
  it("finds notes across shifts, case-insensitively, oldest first", () => {
    expect(nk(twoShifts(), at("18:00"), "search", "Api").out).toBe(
      "shift-20261223-1300  13:10  deployed API\nshift-20261223-1700  17:05  api rolled back\n",
    );
  });

  it("joins a multi-word query with spaces", () => {
    expect(nk(twoShifts(), at("18:00"), "search", "rolled", "back").out).toBe(
      "shift-20261223-1700  17:05  api rolled back\n",
    );
  });

  it("says when nothing matches", () => {
    const result = nk(twoShifts(), at("18:00"), "search", "pager");
    expect(result.code).toBe(0);
    expect(result.out).toBe("no matches\n");
  });

  it("requires a query", () => {
    const result = nk(twoShifts(), at("18:00"), "search");
    expect(result.code).toBe(2);
    expect(result.err).toBe("search query required\n");
  });
});
