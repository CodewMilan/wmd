---
id: FEAT-158
title: Add average --json
priority: 158
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-158.test.ts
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
`nightkit average --json` prints the averages as JSON.

## Behaviour
- `{"ended":n,"averageMinutes":m,"averageNotes":x}` where minutes are floored and notes is the plain average (e.g. 1.5).
- No ended shifts: `{"ended":0,"averageMinutes":null,"averageNotes":null}`.

## Done when
`target/acceptance/FEAT-158.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
