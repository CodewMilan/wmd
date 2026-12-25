# Moonlighter

Moonlighter is a crew of agents that ships a feature backlog overnight. You write the tickets and go to sleep. In the morning you get merged pull requests, a timestamped log, and a report of what shipped and what did not.

Three tools share the work, and none of them can skip the others:

- **Omega** runs the crew. Each agent has one job, and work moves from one agent to the next.
- **Tirion** writes every code change.
- **SonarQube Cloud** decides whether that change may land on `main`.

Built for the [WeMakeDevs Night Shift Hackathon](https://www.wemakedevs.org/hackathons/nightshift) (17–23 Dec 2026).

## The overnight run

The crew ran unattended from **17:19 to 23:22 IST on 23 Dec 2026** (6 hours 2 minutes, 0 restarts).

| | |
| --- | --- |
| Shipped | 227 tickets |
| Failed | 4 tickets |
| Log | [`runs/run-20261223-1719/log.jsonl`](runs/run-20261223-1719/log.jsonl) |
| Morning report | [`runs/run-20261223-1719/summary.md`](runs/run-20261223-1719/summary.md) |
| SonarQube Cloud | [CodewMilan_wmd](https://sonarcloud.io/project/overview?id=CodewMilan_wmd) |

A later short run shows the pull-the-plug path. The process was killed while FEAT-233 was merging. `npm run resume` continued that same ticket, and FEAT-234 shipped after it. The resume line in that log reads `resumed at phase integrating`.

## How a ticket moves

```
Scout → Builder → Gatekeeper → Reviewer → Integrator → main
                                              ↑
                                         SonarQube
         Scribe writes a log line after every step
```

1. **Scout** reads the queue on disk and picks the next ticket that is not done or failed.
2. **Builder** starts a branch named `moonlighter/<ticket>-attempt-<n>` and hands the ticket to Tirion. Tirion edits only the files the ticket allows.
3. **Gatekeeper** runs the existing test suite, then the ticket's acceptance test. A failure goes back to Builder for another attempt, up to the attempt limit.
4. **Reviewer** rejects a change that touches no files, touches too many files, or edits a path the ticket forbids.
5. **Integrator** pushes the branch, opens a pull request, and waits for the SonarQube Cloud quality gate on that pull request. Green means squash-merge. Red means no merge, and the reason goes in the log.
6. **Scribe** appends one timestamped line per step, including failures.

When the queue is empty, Gatekeeper re-checks `main`: the tests, every shipped ticket's acceptance test, and the Sonar gate. Then the crew waits and looks for work again.

No agent writes to `main` directly. No agent waits for a person to answer a question. Tirion is told not to ask: if a ticket is incomplete, the attempt stops and the crew moves on.

## Omega

The crew is an Omega application, built with `@future-agi/omega-core`. Six agents are registered on the runtime, and each one owns a tool:

| Agent | Tool | What it does |
| --- | --- | --- |
| Scout | `pick_next` | Returns the next pending ticket, or nothing |
| Builder | `build_item` | Calls Tirion and reports the branch and files changed |
| Gatekeeper | `run_gate`, `watch_main` | Runs the local checks, and re-checks `main` when the queue is empty |
| Reviewer | `review_diff` | Checks the size and the paths of the diff |
| Integrator | `integrate_branch` | Opens the pull request, waits for Sonar, merges only on green |
| Scribe | `write_log` | Appends the timestamped log line |

The loop never calls those steps directly. It asks Omega to run the tool that belongs to the current phase. The phase work itself is ordinary code: read the disk, call Tirion, run tests, talk to GitHub and Sonar. That split is what lets the run go all night without a model stopping to ask a question, while the roles and the handoff order stay in Omega.

Only packages from the `@future-agi` scope are used: `@future-agi/omega-core`, `@future-agi/omega-sdk`, and `@future-agi/omega-memory`.

## Tirion

Tirion is the only thing that writes product code. Builder runs it headless:

```bash
tirion --prompt "<ticket>" --mode build
```

The prompt includes the ticket, the allowed paths, the files it must not touch, the file limit, and the acceptance test to satisfy. Tirion is also told to read `target/CONVENTIONS.md`, not to commit, and not to ask questions. The crew commits, pushes, and opens the pull request. A dry run skips Tirion and is only for checking the loop.

## SonarQube

SonarQube Cloud is the only door to `main`. Local tests decide whether a change is worth a pull request. The Sonar quality gate on that pull request decides whether it merges. A red gate leaves the pull request open and records the failing metric in the log. The gate was not relaxed for the overnight run.

The project is [CodewMilan_wmd](https://sonarcloud.io/project/overview?id=CodewMilan_wmd).

## If the process is killed

Progress lives on disk, not in memory:

| File | What it remembers |
| --- | --- |
| `state/cursor.json` | The ticket and the phase in progress |
| `state/progress.json` | Which tickets are done or failed |
| `state/attempts.json` | How many times each ticket has been tried |
| `state/queue.json` | The backlog |
| `runs/<run>/log.jsonl` | Every step, with a timestamp |

`npm run resume` reads the cursor and continues that ticket from the saved phase. If the kill happened during the merge, the crew reuses the pull request already open for that branch. The log ignores a replayed line with the same ticket, phase, and attempt, so finished work is not counted twice. The run clock is the timestamp of the first log line, so a resume does not restart the clock.

## The sample app

The crew works on `target/`, a small command-line shift log called **nightkit**. A ticket is a markdown file in `tickets/` plus an acceptance test in `target/acceptance/`. The crew may change `target/src` and `target/test`. It may not change the acceptance tests, the package files, or the orchestrator in `src/`.

## Requirements

- Node.js 22.18 or later
- [Tirion](https://www.tirioncode.com/), signed in, with a model selected
- Omega packages from the `@future-agi` scope only
- A SonarQube Cloud project and token
- A GitHub token that can open and merge pull requests
- `gh`, the GitHub CLI

## Setup

```bash
cp .env.example .env
# fill in the keys; never commit .env

npm install
npm install --prefix target

tirion auth status
```

## Run

```bash
# Check that Tirion, GitHub, and Sonar are reachable
npm run preflight

# Exercise the loop without calling Tirion
MOONLIGHTER_DRY_RUN=1 npm start

# Live run
npm start

# After a kill, continue from the last saved step
npm run resume

npm run status
npm run report
npm run dashboard
```

The dashboard is read-only and listens on [http://localhost:4317](http://localhost:4317).

A dry run is for development. A real run uses Tirion for every code change, and SonarQube for every merge.

## Other tools used

- Cursor (Grok 4.7) for planning, scaffolding, and review while the project was being built. Tirion wrote the ticket changes during the overnight run.

## Layout

```
src/           Omega crew, Tirion wrapper, Sonar gate, morning report
target/        nightkit, the app the crew changes
tickets/       feature backlog
state/         checkpoints written during a run
runs/          timestamped logs and morning reports
docs/          design notes
```
