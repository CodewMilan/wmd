import { expect, test } from "vitest";
import { freshHome, run } from "./helpers.ts";

test("FEAT-233 nightkit ping prints pong", () => {
  expect(run(freshHome(), "10:00", "ping")).toEqual([0, "pong\n", ""]);
});
