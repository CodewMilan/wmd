---
id: FEAT-204
title: Add undo <n>
priority: 204
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-204.test.ts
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
`nightkit undo <n>` removes the last N notes of the open shift.

## Behaviour
- Prints `removed <n> note(s)` using `plural`. Plain `undo` is unchanged.
- More than the shift has: exit 1, `only <count> note(s) to undo`, nothing removed. Invalid n: exit 2, `n must be a positive integer`.

## Done when
`target/acceptance/FEAT-204.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
