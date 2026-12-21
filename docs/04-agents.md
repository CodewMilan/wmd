# 04 — The Agent Crew

Five roles. Each has one job. They hand work to each other through the on-disk
queue and state, never through memory alone (so a restart loses nothing).

> Roles can be collapsed into fewer Omega agents if the SDK makes that cleaner —
> what matters for scoring is **clear, separate responsibilities with visible
> handoffs**, not the exact agent count.

## 1. Scout — picks the work

- Reads `queue.json`. Picks the next item (feature ticket first; SonarQube issue as
  fallback when features run out).
- Writes a tight, self-contained task description for the Builder.
- Prioritizes: real bugs/blockers and high-impact files before cosmetic items.
- Writes `cursor.json` = "now working on item X" **before** handing off (checkpoint).

## 2. Builder — writes the code

- Invokes Tirion headless: `tirion --prompt "<Scout's task>"` on a fresh branch
  named `moonlighter/<item-id>-attempt-<n>`.
- Does **not** judge its own work — that's the Gatekeeper's job.
- Reports back: branch name, files changed. Checkpoints `"built"`.
- Uses `@future-agi/omega-memory` to pull codebase conventions so builds stay
  consistent across the night.

## 3. Gatekeeper — decides keep or toss

Runs three checks, in cheapest-first order (fail fast):

1. **Existing test suite** — did we break anything?
2. **Acceptance tests** from the ticket — does the feature actually do what was asked?
3. **SonarQube gate** — is the quality gate green on this change?

All three green → pass to Reviewer. Any red → back to the retry decision.
**This is the only path to `main`.** (Hard line 4 + the "Best" tier.)

## 4. Reviewer — the anti-cheat

A lightweight sanity pass before a PR opens, so the crew can't "win" dishonestly:

- Rejects fixes that just **delete code** to silence a warning.
- Rejects **suspiciously large diffs** (configurable cap).
- Rejects changes that touch files outside the item's scope.
- On reject → treat like a failed attempt.

This directly feeds the "trustworthy output" 20-point category.

## 5. Scribe — the record keeper

- Appends a timestamped line to `runs/<run>/log.jsonl` after every step.
- Updates the live dashboard state.
- Rolls the log into the **morning report** (`08-morning-report.md`).
- Records in memory which strategies passed/failed for which item types.

## Handoff rules (the important bit)

- Every handoff is preceded by a **checkpoint to disk**. If the process dies between
  two agents, the restart knows exactly which agent was next.
- No agent ever waits on human input. If an agent *would* need to ask a question,
  that's a spec defect in the ticket — the item is marked `failed: underspecified`
  and the crew moves on. (Protects the 6-hour run, hard line 5.)
- No agent writes to `main`. Only the Gatekeeper's green result authorizes a merge/PR.

## Retry policy

- Up to **N attempts per item** (default 3), each a fresh branch.
- Between attempts, the Scribe records *why* it failed, and the Builder is given
  that reason on the next attempt (via memory) so it doesn't repeat the mistake.
- After N failures: mark `failed`, drop the branches, move on. Honest failure is
  fine — the morning report admits it, which is rewarded, not penalized.
