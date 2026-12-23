import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-188 config list --json prints the set keys", () => {
  const home = script(`
    06:00 config set team infra
    06:01 config set name "Zoe Q"
  `);
  expect(run(home, "07:00", "config", "list", "--json")).toEqual([0, '{"name":"Zoe Q","team":"infra"}\n', ""]);
  expect(run(freshHome(), "07:00", "config", "list", "--json")).toEqual([0, "{}\n", ""]);
});
