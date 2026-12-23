---
id: FEAT-083
title: Add nightkit now
priority: 83
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-083.test.ts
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
`nightkit now` prints the clock nightkit is using.

## Behaviour
- Prints `<YYYY-MM-DD> <HH:MM> UTC` from `NIGHTKIT_NOW` or the real time, seconds dropped.

## Done when
`target/acceptance/FEAT-083.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
