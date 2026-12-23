---
id: FEAT-191
title: Add tags --min
priority: 191
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-191.test.ts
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
`nightkit tags --min <N>` keeps tags used at least N times.

## Behaviour
- Same output format; none left: `no tags yet`.
- Missing or invalid N: exit 2, `min must be a positive integer`.

## Done when
`target/acceptance/FEAT-191.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
