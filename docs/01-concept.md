# 01 — Concept

## What we're building, plainly

A team of AI agents that works on your codebase while you sleep. You give it a
short list of small feature tickets at night. By morning, each one is either a
finished pull request or an honestly-reported failure.

## What it does, precisely

It runs one small loop, over and over, unattended, for 6+ hours:

1. **Pick** the next work item from a queue (a feature ticket, or a cleanup task).
2. **Checkpoint** — write "starting item X" to disk before doing anything.
3. **Build** — hand the item to Tirion headless; Tirion writes the code on a branch.
4. **Verify** — run the item's acceptance tests **and** the existing test suite
   **and** the SonarQube quality gate.
5. **Decide** — all green → open a PR (or merge). Not green after N tries → mark
   failed, discard the branch, move on.
6. **Log** — append a timestamped line to the run log.
7. **Repeat** — go back to step 1.

When the feature queue is empty, step 1 falls back to pulling the next SonarQube
issue, so the crew never sits idle during the run.

## Two things that are not basic

Everything above sounds simple. The hard, winning parts are:

- **It never asks you anything.** New features normally need clarification
  ("where does this go?"). We remove that need by feeding it complete specs up
  front (see `07-feature-tickets.md`). One prompt answered = the 6-hour run is void.
- **It survives the plug being pulled.** Because it checkpoints after every step,
  killing it mid-build and restarting resumes at the exact item with no repeated
  work. Judges rerun this themselves on finalists.

## What it is NOT

- Not a general "AI builds your whole app" tool. It works a **queue of small,
  well-specified items**. Narrow beats broad.
- Not a bot that opens PRs against other people's projects. It only ever touches
  **our own repo or our own fork** (see `10-submission-checklist.md`, rule 9).
- Not dependent on a human during the run. Any design that needs a mid-run answer
  is wrong.

## The headline vs. the filler

- **Headline:** ships feature tickets overnight (Tirion builds, Sonar gates, PRs open).
- **Filler:** when features run out, it fixes SonarQube issues so the run stays busy.

Features are the story we demo. Cleanup is the safety net that keeps the run clean.

## The demo in one sentence

"We gave it a backlog at midnight, pulled the plug on it twice, and woke up to
finished, gated pull requests — here's the live dashboard and the morning report."
