---
id: FEAT-104
title: Add nightkit mttr
priority: 104
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-104.test.ts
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
`nightkit mttr` reports mean time to resolve.

## Behaviour
- Across all shifts, closed incidents only: print `incidents closed: <n>` and `mean time to resolve: <duration>` (mean rounded down to minutes).
- None closed: print `no closed incidents`, exit 0.

## Done when
`target/acceptance/FEAT-104.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
