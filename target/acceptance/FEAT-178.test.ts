import { expect, test } from "vitest";
import { run, script } from "./helpers.ts";

test("FEAT-178 report --pinned shows only pinned notes", () => {
  const home = script(`
    14:00 start
    14:10 note --pin "keep this"
    14:20 note "drop this"
  `);
  const out = run(home, "15:00", "report", "--pinned")[1];
  expect(out).toContain("Notes: 1\n\n- 14:10 [pinned] keep this\n");
  expect(out).not.toContain("drop this");
});
