---
id: FEAT-207
title: Add handoffs --count
priority: 207
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-207.test.ts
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
`nightkit handoffs --count` counts handed-off shifts.

## Behaviour
- Prints `<n> handoff(s)` using `plural`, including `0 handoffs`.

## Done when
`target/acceptance/FEAT-207.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
