---
id: FEAT-116
title: Add doctor --json
priority: 116
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-116.test.ts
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
`nightkit doctor --json` prints the health check as JSON.

## Behaviour
- One line with keys in this order: `home`, `shifts`, `open`, `corrupt`, `ok` (boolean). Exit code matches the text mode.

## Done when
`target/acceptance/FEAT-116.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
