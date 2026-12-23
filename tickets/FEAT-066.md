---
id: FEAT-066
title: Add nightkit average
priority: 66
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-066.test.ts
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
`nightkit average` describes a typical shift.

## Behaviour
- Considers ended shifts only. Prints `ended shifts: <n>`, `average duration: <duration>` (mean minutes rounded down) and `average notes: <mean with one decimal>`.
- No ended shifts: print `no ended shifts`, exit 0.

## Done when
`target/acceptance/FEAT-066.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
