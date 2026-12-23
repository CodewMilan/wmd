---
id: FEAT-053
title: Add nightkit streak
priority: 53
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-053.test.ts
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
`nightkit streak` counts consecutive days with a shift.

## Behaviour
- Count consecutive UTC dates, ending today (the date of now), on which at least one shift started.
- Print `streak: <n> day(s)`. No shift today means `streak: 0 days`.

## Done when
`target/acceptance/FEAT-053.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
