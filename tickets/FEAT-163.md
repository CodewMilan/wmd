---
id: FEAT-163
title: Add weekly --json
priority: 163
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-163.test.ts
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
`nightkit weekly --json` prints the weekly rollup as JSON.

## Behaviour
- Array of `{week, shifts, notes, minutes}` oldest first (`[]` with no shifts). Share the rollup code with `daily --json`.

## Done when
`target/acceptance/FEAT-163.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
