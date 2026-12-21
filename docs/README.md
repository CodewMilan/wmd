# Moonlighter

> A crew of AI agents that ships your feature backlog **overnight** — builds each
> feature with Tirion, tests it, gates it through SonarQube, opens a pull request,
> and survives being killed and restarted. When the feature queue runs dry, it
> falls back to cleaning up code quality. You wake up to finished PRs and an honest
> morning report.

Built for the **WeMakeDevs Night Shift Hackathon** (17–23 Dec 2026).

> **Codename:** "Moonlighter" is a working name (moonlighting = a second job worked
> at night). Rename freely — search-and-replace across these docs.

---

## The one-line pitch

Hand it a list of small, well-specified feature tickets before bed. Overnight it
works the queue: **Omega** drives the crew, **Tirion** writes each change headless,
**SonarQube** gates every one, nothing merges unless it's green. It checkpoints
after every step, so if the power is pulled mid-build it resumes exactly where it
stopped with no repeated work.

## Why this wins

The hackathon scores reliability and integration, not novelty. Moonlighter is
aimed straight at the rubric:

- **Tirion is central to the build** — it's building features, not just patching.
- **Omega runs a real crew** — agents with distinct jobs, saved progress, clean resume.
- **Tools together, "Best" tier** — every code change goes through Tirion and nothing
  merges until SonarQube passes.
- **A team would actually leave it running** — a nightly feature/cleanup crew is a
  real recurring chore with trustworthy, gated output.

## Read these in order

| # | File | What's in it |
|---|------|--------------|
| — | `README.md` | This file: the pitch and the index. |
| 01 | `01-concept.md` | What we're building, plain and precise. |
| 02 | `02-hackathon-rules.md` | Hard lines, scoring, and how our build maps to each. |
| 03 | `03-architecture.md` | The overnight loop, the three tools, data flow, repo layout. |
| 04 | `04-agents.md` | The crew: each agent's job and how they hand off. |
| 05 | `05-features.md` | The full feature set, tiered by risk and priority. |
| 06 | `06-reliability.md` | Checkpoint/resume, pull-the-plug, the 6-hour run, cost caps. |
| 07 | `07-feature-tickets.md` | The ticket format that keeps the crew unattended. |
| 08 | `08-morning-report.md` | The report spec and an example. |
| 09 | `09-build-plan.md` | The 2.5-day timeline and build order. |
| 10 | `10-submission-checklist.md` | Compliance, disqualifier traps, and bonuses. |

## Status of these docs

These are **planning docs**, written before the tools are installed. Anything
describing the exact Omega SDK or Tirion CLI surface is a best-guess **design**
and is marked *(confirm against real docs)*. Verify those once the packages are
installed (see `09-build-plan.md`, 21 Dec night).
