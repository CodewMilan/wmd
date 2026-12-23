---
id: FEAT-189
title: Add note --ago
priority: 189
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-189.test.ts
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
`nightkit note --ago <minutes> <text...>` records a note N minutes before now.

## Behaviour
- The note is inserted in time order, like `note --at`. Prints `noted (<count>)` as usual.
- Invalid minutes: exit 2, `ago must be a positive integer`. Before the shift start: exit 2, `note time before shift start`.

## Done when
`target/acceptance/FEAT-189.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
