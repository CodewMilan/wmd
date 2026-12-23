---
id: FEAT-230
title: Add incidents --latest
priority: 230
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-230.test.ts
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
`nightkit incidents --latest` prints only the newest incident of the latest shift.

## Behaviour
- Same line format as `incidents`. None: `no incidents`. No shifts: exit 1, `no shifts yet`.

## Done when
`target/acceptance/FEAT-230.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
