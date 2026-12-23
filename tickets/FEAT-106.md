---
id: FEAT-106
title: Add whoami --json
priority: 106
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-106.test.ts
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
`nightkit whoami --json` prints identity as JSON.

## Behaviour
- Prints `{"name":<name or null>,"team":<team or null>}` on one line, keys in that order.

## Done when
`target/acceptance/FEAT-106.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
