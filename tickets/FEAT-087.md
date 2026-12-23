---
id: FEAT-087
title: Retry FEAT-018: Filter nightkit report with --since
priority: 87
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-018.test.ts
doNotTouch:
  - src/**
  - target/acceptance/**
  - target/package.json
  - target/package-lock.json
  - target/vitest.config.ts
  - target/vitest.acceptance.config.ts
  - target/CONVENTIONS.md
---

Retry of FEAT-018. Every earlier attempt passed its tests but the Sonar PR gate rejected it, mainly for duplicated code. Follow the duplication rules in `target/CONVENTIONS.md` this time: reuse existing helpers and keep any unit test short.

## Goal
`nightkit report --since <ISO timestamp>` shows only notes at or after that time.

## Behaviour
- Keeps notes whose `at` is at or after the given time. The `Notes:` line shows the filtered count.
- A value that does not parse as a date (or is missing): exit 2, stderr `invalid --since value`.
- Combines with `--tag`, `--id` and `--json` when those exist.

## Done when
`target/acceptance/FEAT-018.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
