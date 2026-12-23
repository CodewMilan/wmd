import { expect, test } from "vitest";
import { freshHome, run, script } from "./helpers.ts";

test("FEAT-209 whoami --name prints only the configured name", () => {
  expect(run(script('08:00 config set name "Ria K"'), "09:00", "whoami", "--name")).toEqual([0, "Ria K\n", ""]);
  expect(run(freshHome(), "09:00", "whoami", "--name")).toEqual([1, "", "name is not set\n"]);
});
