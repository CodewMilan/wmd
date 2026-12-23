---
id: FEAT-162
title: Add daily --json
priority: 162
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-162.test.ts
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
`nightkit daily --json` prints the daily rollup as JSON.

## Behaviour
- Array of `{day, shifts, notes, minutes}` oldest first (`[]` with no shifts). Extend the shared rollup code rather than duplicating it.

## Done when
`target/acceptance/FEAT-162.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
