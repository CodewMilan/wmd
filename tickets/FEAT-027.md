---
id: FEAT-027
title: Add nightkit rm
priority: 27
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-027.test.ts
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
`nightkit rm <n>` deletes note n from the open shift.

## Behaviour
- Output: `removed: <text>`. The other notes keep their order.
- No open shift: exit 1, stderr `no open shift`.
- Missing n: exit 2, stderr `note number required`. Invalid or out of range: exit 2, stderr `no note <n>`.

## Done when
`target/acceptance/FEAT-027.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
