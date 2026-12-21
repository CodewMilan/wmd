# 08 — Morning Report

A scored bonus (→ AirPods 5 per member) **and** a core trust signal. Build it from
day one, not at the end. It's assembled by the Scribe from `runs/<run>/log.jsonl`.

## Rules (from the hackathon build notes)

- **Short.** Skimmable in under a minute.
- **Honest.** Admits failures plainly. Honest failure scores well; fake success doesn't.
- **Linked.** Every change links to its PR/commit. Every failure says why.

## What it contains

1. **Headline line** — "Built 4 of 6 features, fixed 9 cleanup issues, 2 failed."
2. **Run facts** — start/end time, total unattended duration, number of restarts
   survived (if the plug was pulled), total model spend vs cap.
3. **Quality movement** — SonarQube grade / gate status before vs after.
4. **Shipped** — table of each completed item → PR link, files touched, tests passed.
5. **Failed** — each failed item → reason (tests failed / underspecified / cap hit),
   with the branch left for inspection if useful.
6. **What it learned** — any conventions recorded to memory (optional, nice touch).

## Example (`runs/run-20261222-2300/summary.md`)

```markdown
# Moonlighter — Morning Report
**Run:** 22 Dec 23:00 → 23 Dec 05:14 IST · 6h 14m unattended · survived 2 restarts
**Spend:** $3.80 of $8.00 cap · **Quality gate:** was FAILING (C) → now PASSING (A)

## Headline
Built **4 of 6** feature tickets, fixed **9** cleanup issues, **2** tickets failed.

## Shipped (13)
| Item | What | PR | Tests |
|------|------|----|-------|
| FEAT-011 | `report --json` flag | #42 | 3/3 ✅ |
| FEAT-014 | retry on 429 in client | #43 | 5/5 ✅ |
| FEAT-016 | empty-state message | #44 | 2/2 ✅ |
| FEAT-019 | config validation | #45 | 4/4 ✅ |
| FIX-001…009 | 9 Sonar code smells | #46 | gate green |

## Failed (2) — honest
- **FEAT-013** (pagination) — acceptance tests failed after 3 attempts; the spec
  didn't define behaviour past the last page. Branch left at `moonlighter/FEAT-013-attempt-3`.
  → *sharpen the ticket.*
- **FEAT-018** (export to CSV) — hit per-item spend cap mid-build; skipped cleanly.

## Notes
Recorded to memory: this repo uses `vitest` + camelCase config keys; applied to all builds.
```

## Where it shows up

- Written to `runs/<run>/summary.md` (committed — it's part of the proof).
- Rendered on the **live dashboard** so the demo can show it directly (hard line 7
  wants the report shown in the demo).
- Optionally posted to a channel in the morning *(confirm before wiring any send).*
