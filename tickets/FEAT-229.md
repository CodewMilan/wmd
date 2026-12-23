---
id: FEAT-229
title: Add export --notes-only
priority: 229
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-229.test.ts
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
`nightkit export --csv --notes-only` drops the CSV header row.

## Behaviour
- Output is the same rows as `export --csv` without the first line.

## Done when
`target/acceptance/FEAT-229.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
