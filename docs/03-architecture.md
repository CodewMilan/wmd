# 03 — Architecture

## The three tools and their jobs

- **Tirion** — the AI coding tool. It *writes the code*. Runs headless via
  `tirion --prompt "<task>"` so no human clicks are needed. It is the main build
  tool (hard line 2). *(Confirm exact CLI flags against Tirion docs once installed.)*
- **Omega** (`@future-agi/*`) — the agent framework. It *orchestrates the crew*:
  defines agents, routes work between them, and (via `@future-agi/omega-memory`)
  remembers things across the run. It is the runtime the crew runs on.
- **SonarQube Cloud** — the quality gate. It *decides if a change is good enough
  to keep*. The gate is the only door to `main`.

## The overnight loop (the spine)

```
        ┌──────────────────────────────────────────────────────────┐
        │                    MOONLIGHTER RUN LOOP                   │
        └──────────────────────────────────────────────────────────┘

   [Queue]──▶ Scout: pick next item ──▶ checkpoint("picked", item)
                                             │
                                             ▼
                        Builder: tirion --prompt "<item spec>"
                                   (writes code on a fresh branch)
                                             │
                                             ▼
                        checkpoint("built", item, branch)
                                             │
                                             ▼
         Gatekeeper: run acceptance tests + existing suite + SonarQube gate
                                             │
                         ┌───────────────────┴───────────────────┐
                    all green                               red / failed
                         │                                       │
                         ▼                                       ▼
            Reviewer: sanity-check diff                 attempts < N ?
            (no cheating, size ok)                      ├─ yes ▶ retry Builder
                         │                              └─ no  ▶ mark FAILED, drop branch
                         ▼                                       │
            open PR  +  checkpoint("done", item) ◀───────────────┘
                         │
                         ▼
            Scribe: append run-log line, update dashboard + report
                         │
                         ▼
                 back to Scout (next item)
```

When `[Queue]` has no feature tickets left, Scout pulls the next **SonarQube issue**
instead, so the loop never stalls.

## Integration tiers (hit "Best")

- **Good:** built with Tirion, runs on Omega.
- **Better:** Omega agents read SonarQube results and act on them.
- **Best (our target):** Omega hands every code change to Tirion, and **nothing
  merges until SonarQube passes.**

Design consequence: there is exactly **one path to `main`** — through the Gatekeeper.
No agent writes to `main` directly. If it didn't pass the gate, it doesn't merge.

## Data flow / state

Everything the crew needs to resume lives on disk, not in memory:

```
state/
  queue.json          # remaining work items, in order
  progress.json       # per-item status: pending | picked | built | done | failed
  attempts.json       # per-item attempt counter
  cursor.json         # the single source of truth: "what am I on right now"
  memory/             # @future-agi/omega-memory store (codebase conventions, what passed)
runs/
  run-YYYYMMDD-HHMM/
    log.jsonl         # timestamped, append-only event log
    summary.md        # the morning report for this run
```

On startup the crew reads `cursor.json` + `progress.json` and continues. Nothing is
"in flight" that isn't also on disk. See `06-reliability.md`.

## Suggested repo layout

```
moonlighter/
  README.md                 # what the agents do + how to run (hard line 3)
  .env.example              # fake keys only; real keys never committed
  package.json              # Node 22.18+, @future-agi/* deps only
  sonar-project.properties  # SonarQube Cloud config
  src/
    orchestrator/           # the Omega crew + loop
      agents/               # scout, builder, gatekeeper, reviewer, scribe
      loop.ts
      checkpoint.ts
      queue.ts
    gate/                   # SonarQube + test-runner wrappers
    tirion/                 # headless Tirion invocation wrapper
    report/                 # morning report builder
    dashboard/              # live status web page
  tickets/                  # the feature backlog (see 07-feature-tickets.md)
  state/                    # runtime state (gitignored except examples)
  runs/                     # run logs (committed — they're the proof)
  docs/                     # these files
  .github/workflows/        # CI that runs the Sonar scan
```

## Target repo (what the crew works ON)

The crew edits a **separate target repo** — an OSS fork or a sample app we're
allowed to use (hard line 9). Keep it as either a git submodule or a sibling
checkout the orchestrator points at via config. Never point it at employer code.

> **To confirm once installed:** exact `@future-agi/omega-sdk` agent + handoff API,
> the `tirion --prompt` flag set and how it reports success/paths, and the SonarQube
> Cloud API call for "is the gate green for this analysis".
