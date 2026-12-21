# 05 — Feature Set

Organizing principle: **two kinds of features.**

- **Inside-the-loop features** run *during* the overnight run. Each one is a new
  thing that can crash the run — and a crashed run disqualifies us (hard line 5).
  Add these carefully and test them hard.
- **Around-the-loop features** (dashboards, reports, PRs, stats) can't void the run.
  Load up on these freely — this is where we get "feature-loaded" for free.

Priority tags: **[P0]** must-have for a valid, winning entry · **[P1]** strong value,
add once P0 is solid · **[P2]** nice-to-have, cut without mercy if time is short.

---

## Core engine (inside the loop)

- **[P0] Agent crew with distinct roles** — Scout / Builder / Gatekeeper / Reviewer /
  Scribe, handing off through disk state. *(Omega 25 pts)*
- **[P0] The build loop** — find → build → verify → keep/toss → log → repeat.
- **[P0] Tirion headless build** — every code change is written by Tirion. *(Tirion 25 pts)*
- **[P0] SonarQube gate as the only path to main** — nothing merges unless green.
  *(Tools-together "Best", 20 pts + tie-break)*
- **[P0] Feature-ticket queue** — works a backlog of specs (see `07`).
- **[P1] Cleanup fallback** — when features run out, pull the next SonarQube issue so
  the run never idles.
- **[P1] Smart prioritization** — bugs/blockers and high-impact files first.
- **[P1] Double verification** — run the existing test suite *and* acceptance tests,
  not just Sonar. *(trustworthiness 20 pts)*
- **[P1] Anti-cheat Reviewer** — reject delete-to-silence, oversized, or out-of-scope diffs.
- **[P2] Learns across the night** — `@future-agi/omega-memory` remembers conventions
  and which fix styles pass, improving consistency as the run goes.

## Reliability (inside the loop — this IS the win)

- **[P0] Checkpoint after every step** to disk.
- **[P0] Resume-from-crash** — restart continues at the exact item. *(pull-the-plug, hard line 6)*
- **[P0] No-repeat guarantee** — finished work never redone after restart.
- **[P0] 6-hour unattended continuous run** with timestamped `runs/` log. *(hard line 5)*
- **[P0] No-prompt design** — the crew never pauses for human input.
- **[P1] Cost cap** — hard spend ceiling on model calls per run / per item.
- **[P1] Survives network drops & API rate limits** — back off and retry, don't die.
- **[P2] Survives multiple kills**, not just one.
- **[P2] Stuck/loop detection** — notices no progress and self-corrects or skips.
- **[P2] Local-model fallback** for cheap steps; big model only for hard builds.

## Visibility (around the loop — safe, huge for the demo)

- **[P1] Live dashboard** — a web page showing current item, queue, pass/fail counts,
  quality score, spend, in real time. The single best demo asset.
- **[P1] PR per feature/fix** — open a real pull request with a written summary, not
  just a silent merge. Judges click through actual work.
- **[P1] Before/after SonarQube score** — show the grade climbing over the night.
- **[P2] Progress metrics** — items/hour, gate pass rate, trend over the run.

## Reporting (around the loop — safe)

- **[P0] Morning report** — short, honest, admits failures, links every change.
  Build from day one. *(scored bonus → AirPods; see `08`)*
- **[P1] Report stats + mini chart** — fixed/built per hour, pass rate, total spend.
- **[P2] Report delivery** — drop the report into a Slack/Discord channel in the morning.
  *(Sending a message is a side-effect — keep it to our own channel and confirm before wiring.)*

## Compliance layer (miss any → disqualified)

- **[P0] Public repo** started in window, README with run steps + other-tools list. *(3)*
- **[P0] SonarQube Cloud linked, gate green on main on real code.** *(4)*
- **[P0] `.env.example`** with fake keys; real secrets never committed.
- **[P0] Node 22.18+, only `@future-agi/*` Omega packages, never `@omega`.** *(11, 12)*
- **[P0] Both feedback forms** submitted. *(8)*

## Win-extras

- **[P0] Demo video < 3 min** — Tirion build, agents working, live pull-the-plug. *(7)*
- **[P1] Social posts** on X + LinkedIn tagging Sonar / Future AGI / WeMakeDevs. *(Keychron)*
- **[P1] Star Omega on GitHub.** *(HomeView draw)*

---

## The honest guardrail

Every **inside-the-loop** feature is a new failure mode for the 6-hour run. The order
is always: **get the P0 spine running clean first, start the 6-hour run on time, then
keep stacking around-the-loop features right up to the deadline** — because those can't
break the run. Resist adding P2 inside-loop features until the run has proven stable.
