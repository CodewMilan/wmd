---
id: FEAT-013
title: Add --tag to nightkit note
priority: 13
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-013.test.ts
doNotTouch:
  - src/**
  - target/acceptance/**
  - target/package.json
  - target/package-lock.json
  - target/vitest.config.ts
  - target/vitest.acceptance.config.ts
  - target/CONVENTIONS.md
---

## Goal
Notes can carry tags, so a team can find deploys or incidents later.

## Behaviour
- `nightkit note --tag Deploy deployed api --tag db` stores text `deployed api` and tags `["deploy", "db"]`.
- `--tag <value>` may appear anywhere and repeat. Tags are lowercased and de-duplicated, keeping first-seen order. All other arguments form the text.
- `--tag` with no value after it: exit 2, stderr `tag value required`.
- The markdown report shows tags after the text: `- 17:10 deployed api #deploy #db`. Notes without tags are unchanged.

## Done when
`target/acceptance/FEAT-013.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
