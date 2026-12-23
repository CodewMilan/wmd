---
id: FEAT-120
title: Add list --ended
priority: 120
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-120.test.ts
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
`nightkit list --ended` shows only ended shifts.

## Behaviour
- Same line format as `nightkit list`.
- None ended: stdout `no ended shifts`, exit 0.

## Done when
`target/acceptance/FEAT-120.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
