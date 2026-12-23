---
id: FEAT-062
title: Add nightkit incident close
priority: 62
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-062.test.ts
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
`nightkit incident close <n>` resolves an incident in the open shift.

## Behaviour
- Sets `closedAt` to now and prints `incident <n> closed after <duration>`.
- Already closed: exit 1, stderr `incident <n> already closed`. No open shift: exit 1, stderr `no open shift`.
- Missing n: exit 2, stderr `incident number required`. Invalid or out of range: exit 2, stderr `no incident <n>`.

## Done when
`target/acceptance/FEAT-062.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
