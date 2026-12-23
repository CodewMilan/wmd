---
id: FEAT-217
title: Add now --date and --time
priority: 217
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-217.test.ts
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
`nightkit now --date` and `now --time` print one part of the current UTC time.

## Behaviour
- `--date` prints `YYYY-MM-DD`; `--time` prints `HH:MM`.

## Done when
`target/acceptance/FEAT-217.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
