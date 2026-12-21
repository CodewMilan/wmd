# Moonlighter

A crew of AI agents that ships a feature backlog overnight. Omega drives the crew, Tirion writes each change, and SonarQube is the only door to `main`. Progress is checkpointed after every step, so a killed process resumes without repeating finished work.

Built for the [WeMakeDevs Night Shift Hackathon](https://www.wemakedevs.org/hackathons/nightshift) (17–23 Dec 2026).

## What the agents do

| Agent | Job |
| --- | --- |
| Scout | Picks the next feature ticket, or a SonarQube cleanup item when the queue is empty |
| Builder | Hands the item to Tirion headless on a fresh branch |
| Gatekeeper | Runs the existing tests, the ticket acceptance tests, and the SonarQube gate |
| Reviewer | Rejects delete-to-silence, oversized, or out-of-scope diffs |
| Scribe | Writes the timestamped run log and the morning report |

No agent writes to `main`. No agent waits for a human. A vague ticket is marked `failed: underspecified` and the crew moves on.

## Requirements

- Node.js 22.18 or later
- [Tirion](https://www.tirioncode.com/) (`tirion --prompt`)
- Omega packages from the `@future-agi` scope only: `@future-agi/omega-core`, `@future-agi/omega-sdk`, `@future-agi/omega-memory`
- A model provider key for Tirion and Omega
- SonarQube Cloud, for the quality gate

## Setup

```bash
cp .env.example .env
# fill in keys

npm install
npm install --prefix target

# Tirion and Omega both need a model before a live run
tirion auth status
omega setup
```

## Run

```bash
# Preflight check: verify environment before running
npm run preflight

# Dry run: exercises the loop, checkpoints, and report without calling Tirion
MOONLIGHTER_DRY_RUN=1 npm start

# Live overnight run
npm start

# After a kill, resume from the last saved step
npm resume

npm status
npm report
```

A dry run is for development. The hackathon run must use Tirion for every code change.

## Other tools used

- Cursor (Grok 4.7) for planning, scaffolding, and review while Tirion had no provider configured. Tirion is the main build tool once a model is connected.

## Layout

```
src/           orchestrator, gate, Tirion wrapper, morning report
target/        sample app the crew works on
tickets/       overnight feature backlog
state/         disk checkpoints (runtime)
runs/          timestamped logs and morning reports
docs/          concept, architecture, reliability, tickets
```
