---
id: FEAT-200
title: Add stats --since
priority: 200
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-200.test.ts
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
`nightkit stats --since <ISO>` only counts shifts started at or after the timestamp.

## Behaviour
- Same output format as `stats`. Invalid or missing value: exit 2, `invalid --since value`.

## Done when
`target/acceptance/FEAT-200.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
