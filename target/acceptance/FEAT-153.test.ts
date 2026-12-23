import { expect, test } from "vitest";
import { freshHome, run } from "./helpers.ts";

test("FEAT-153 help lists every fifth-wave command on its own line", () => {
  const lines = run(freshHome(), "10:00", "help")[1].split("\n").map((line) => line.trim().split(/\s+/)[1]);
  const missing = "tag untag move dedupe heatmap overlaps words backup backups"
    .split(" ")
    .filter((command) => !lines.includes(command));
  expect(missing).toEqual([]);
});
