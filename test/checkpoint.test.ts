import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { writeJsonAtomic, readJson } from "../src/fs/atomic.ts";
import { parseTicket } from "../src/orchestrator/queue.ts";

const dirs: string[] = [];

afterEach(async () => {
  await Promise.all(dirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
});

describe("atomic json", () => {
  it("writes and reads a checkpoint", async () => {
    const dir = await mkdtemp(join(tmpdir(), "moonlighter-"));
    dirs.push(dir);
    const path = join(dir, "cursor.json");
    await writeJsonAtomic(path, { phase: "built", itemId: "FEAT-001" });
    const value = await readJson(path, { phase: "idle" });
    expect(value).toEqual({ phase: "built", itemId: "FEAT-001" });
  });
});

describe("ticket parser", () => {
  it("reads frontmatter and body", () => {
    const ticket = parseTicket(
      "tickets/FEAT-001.md",
      `---
id: FEAT-001
title: Add a --json flag
priority: 1
maxFilesTouched: 4
scope:
  - target/src/cli.ts
acceptanceTests:
  - test/cli.json.test.ts
doNotTouch:
  - src/**
---

## Goal
Print JSON.
`,
    );
    expect(ticket.id).toBe("FEAT-001");
    expect(ticket.scope).toEqual(["target/src/cli.ts"]);
    expect(ticket.body).toContain("Print JSON.");
  });
});
