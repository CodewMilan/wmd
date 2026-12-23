---
id: FEAT-216
title: Add doctor --quiet
priority: 216
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-216.test.ts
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
`nightkit doctor --quiet` reports only through the exit code.

## Behaviour
- Prints nothing; exit code is the same as plain `doctor`.

## Done when
`target/acceptance/FEAT-216.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
