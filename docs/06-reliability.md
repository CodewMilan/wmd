# 06 — Reliability (the moat)

This is where the hackathon is won or lost. Hard lines 5 and 6 eliminate most teams.
The idea is simple; the discipline is everything.

## Principle: disk is the only truth

Nothing the crew needs to continue may live only in memory. After **every** step, the
current position and status are written to disk. If the process dies at any instant,
a fresh start reads disk and continues. "In flight but not saved" must never exist.

## The cursor model

One file, `state/cursor.json`, is the single source of truth:

```json
{
  "runId": "run-20261222-2300",
  "itemId": "FEAT-014",
  "phase": "built",            // picked | built | verifying | reviewing | done | failed
  "branch": "moonlighter/FEAT-014-attempt-2",
  "attempt": 2,
  "updatedAt": "2026-12-22T23:41:07+05:30"
}
```

Restart logic:

1. Read `cursor.json` and `progress.json`.
2. If `phase` is a completed terminal state (`done`/`failed`) → advance to next item.
3. Otherwise **re-run from the start of the current phase** for the current item.
   Phases are built to be **idempotent**: re-running a phase produces the same
   result and never double-commits.

## Idempotency rules (so "resume" never repeats finished work)

- **Branch naming is deterministic:** `moonlighter/<itemId>-attempt-<n>`. On resume,
  if the branch already exists, reuse/reset it rather than creating a duplicate.
- **A merge/PR is recorded before it's considered done.** On resume, if `progress.json`
  says an item is `done` and the PR exists, skip it entirely.
- **The gate result is cached per (item, attempt).** Re-verifying a already-passed
  attempt returns the cached pass instead of rebuilding.
- **Log writes are append-only and tagged with item+phase**, so a replayed phase is
  visible but not counted twice in the report (dedupe by `itemId+phase+attempt`).

## The 6-hour unattended run (hard line 5)

Requirements and how we meet them:

- **≥ 6 continuous hours**, inside the window → schedule it to start **no later than
  overnight 22→23 Dec**. Do not leave it for the last evening.
- **Timestamped log in `runs/`** → `log.jsonl`, one JSON object per line, each with an
  ISO timestamp (+05:30).
- **No human touches it** → the crew must never block on input. Guards:
  - No interactive Tirion mode — only `--prompt` headless.
  - Any agent that would ask a question instead marks the item `failed: underspecified`
    and moves on.
  - No `readline`, no confirmation prompts, no "press y to continue" anywhere in the loop.
  - CI/credentials pre-checked before the run starts (a mid-run auth prompt = death).

## The pull-the-plug test (hard line 6)

Judges will: start it, kill it mid-job, restart it, and verify it resumes from the
last saved step with **no finished work repeated.** They rerun this themselves.

Our acceptance test for ourselves (run it many times before submitting):

1. Start the crew on a known queue.
2. `kill -9` the process at a random moment (script it to kill at several phases:
   mid-build, mid-verify, post-merge-pre-log).
3. Restart.
4. Assert: no duplicate PRs/commits, no item built twice, the log shows a clean
   resume, and the final set of merged items equals the no-kill baseline.

If any kill point fails this, fix it before adding any feature. This test is the
product.

## Cost & spend control

- Hard ceiling per run and per item on model spend; when hit, pause **new** items but
  finish the current one cleanly and report the cap was reached.
- Consider a local model for cheap steps (triage, log summarizing) and the paid model
  only for the actual Tirion build.
- `.env.example` documents the knobs; real keys never committed.

## Failure handling philosophy

Failures are expected and **honest failure scores well.** A feature that can't pass
its tests after N tries is dropped and reported ("built 4/6, 2 failed their tests").
What must never happen: a silent hang, an unattended prompt, or a false "done".
