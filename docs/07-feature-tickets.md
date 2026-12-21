# 07 — Feature Tickets (what keeps the crew unattended)

The single thing that makes "ship a feature overnight" survivable is **ticket
quality.** A vague ticket makes an agent want to ask a question — and a question
answered voids the 6-hour run. So the ticket must contain everything the Builder
needs, and a machine-checkable definition of "done."

## Rules for a good ticket

1. **Small.** One feature, implementable in a handful of files. If it's big, split it.
2. **Self-contained.** No "ask the team", no "figure out the best approach". All
   decisions are already made in the ticket.
3. **Testable done-signal.** Ships with acceptance criteria expressed as tests (or a
   precise, automatable check). "Done" = those tests pass **and** the Sonar gate is green.
4. **Scoped file hints.** Name the files/areas it should touch, so the Reviewer can
   reject out-of-scope diffs.
5. **Bounded.** A max-diff hint and any "do not touch" notes.

## Ticket format

Store one file per ticket in `tickets/`, named `FEAT-<nnn>.md`, plus a machine-readable
header. Suggested shape:

```markdown
---
id: FEAT-014
title: Add a --json flag to the `report` command
priority: 2
maxFilesTouched: 4
scope:
  - src/cli/report.*
  - test/cli/report.*
acceptanceTests:
  - test/cli/report.json.spec.ts
doNotTouch:
  - src/cli/index.*   # routing is out of scope for this ticket
---

## Goal
`myapp report --json` should print the same report as `myapp report` but as a single
JSON object to stdout, and nothing else.

## Behaviour (the contract)
- With `--json`: stdout is valid JSON, no human-readable lines, exit code 0.
- Without `--json`: unchanged from today.
- Invalid combo `--json --no-color` → exit code 2 with a one-line stderr message.

## Acceptance tests (authored up front — this is the done-signal)
Implemented in `test/cli/report.json.spec.ts`:
- prints parseable JSON with keys {items, passed, failed, spend}
- default (no flag) output is byte-identical to the current snapshot
- the invalid combo exits 2

## Notes
Reuse the existing report builder in src/report/*. Do not add new dependencies.
```

## Who writes the tickets?

**You do, before the run** — this is the human's job in the loop and it's where the
project's reliability actually comes from. Budget real time for it on 22 Dec. A good
backlog of 5–8 small, well-tested tickets beats 20 vague ones.

> Tip: for the demo, include a couple of tickets that are *visibly* a feature (a new
> CLI flag, a new endpoint, a new small UI toggle) so the morning PRs are easy to show.

## What happens to a bad ticket

If the Builder/Gatekeeper can't satisfy a ticket in N attempts, or an agent detects
it can't proceed without a decision the ticket didn't make, the item is marked
`failed: underspecified` and the crew moves on. The morning report lists it so you can
sharpen it next time. **The crew never stops to ask.**

## Acceptance tests: author-first

Where possible, the acceptance test is written **before** the run (by you, or by a
daytime Tirion session). The Builder's job is then to make an existing failing test
pass — a crisp, unambiguous target. This is the closest thing to a bug fix's "gate
goes green" signal, and it's what makes overnight feature-building reliable.

## Cleanup items (the fallback queue)

Cleanup items need no authored tests — their done-signal is the SonarQube gate itself
(the issue is resolved and the gate stays green). Scout generates these on the fly
from the Sonar issue list when the feature queue empties.
