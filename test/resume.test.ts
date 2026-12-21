import { rm } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { appendLog, readLogEvents, logPath } from "../src/orchestrator/log.ts";

describe("log dedupe (kill-mid-item resume)", () => {
  it("does not double-count a finished item replayed after a kill", async () => {
    const runId = `run-test-${process.pid}-${Date.now()}`;

    // Simulate the original run finishing FEAT-001 through to done.
    const timeline = [
      { itemId: "FEAT-001", phase: "picked", attempt: 1, agent: "scout" },
      { itemId: "FEAT-001", phase: "built", attempt: 1, agent: "builder" },
      { itemId: "FEAT-001", phase: "verifying", attempt: 1, agent: "gatekeeper" },
      { itemId: "FEAT-001", phase: "reviewing", attempt: 1, agent: "reviewer" },
      { itemId: "FEAT-001", phase: "done", attempt: 1, agent: "scribe" },
      { itemId: null, phase: "complete", attempt: 0, agent: "scribe" },
    ];
    for (const e of timeline) {
      await appendLog({ runId, message: "first pass", ...e });
    }

    // Kill happens here. On resume the loop replays the same phases for the
    // same item+attempt (verifying -> reviewing -> done) and drains again.
    const replay = [
      { itemId: "FEAT-001", phase: "resume", attempt: 1, agent: "scribe" },
      { itemId: "FEAT-001", phase: "verifying", attempt: 1, agent: "gatekeeper" },
      { itemId: "FEAT-001", phase: "reviewing", attempt: 1, agent: "reviewer" },
      { itemId: "FEAT-001", phase: "done", attempt: 1, agent: "scribe" },
      { itemId: null, phase: "complete", attempt: 0, agent: "scribe" },
    ];
    for (const e of replay) {
      await appendLog({ runId, message: "replay", ...e });
    }

    const events = await readLogEvents(runId);

    const doneCount = events.filter(
      (e) => e.itemId === "FEAT-001" && e.phase === "done" && e.attempt === 1,
    ).length;
    const completeCount = events.filter((e) => e.phase === "complete").length;
    const resumeCount = events.filter((e) => e.phase === "resume").length;

    expect(doneCount).toBe(1); // finished work recorded exactly once
    expect(completeCount).toBe(1); // queue-drained marker not doubled
    expect(resumeCount).toBe(1); // the resume itself is still recorded

    await rm(logPath(runId), { force: true });
  });

  it("keeps separate attempts distinct (a retry is not deduped away)", async () => {
    const runId = `run-test-retry-${process.pid}-${Date.now()}`;
    await appendLog({ runId, itemId: "FEAT-009", phase: "built", attempt: 1, agent: "builder", message: "a" });
    await appendLog({ runId, itemId: "FEAT-009", phase: "built", attempt: 2, agent: "builder", message: "b" });
    // a duplicate of attempt 1 must be dropped
    await appendLog({ runId, itemId: "FEAT-009", phase: "built", attempt: 1, agent: "builder", message: "a-again" });

    const events = await readLogEvents(runId);
    const built = events.filter((e) => e.itemId === "FEAT-009" && e.phase === "built");
    expect(built.map((e) => e.attempt).sort()).toEqual([1, 2]);

    await rm(logPath(runId), { force: true });
  });
});
