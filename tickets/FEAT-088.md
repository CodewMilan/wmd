---
id: FEAT-088
title: Retry FEAT-027: Add nightkit rm
priority: 88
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

Retry of FEAT-027. Every earlier attempt passed its tests but the Sonar PR gate rejected it, mainly for duplicated code. Follow the duplication rules in `target/CONVENTIONS.md` this time: reuse existing helpers and keep any unit test short.

## Goal
`nightkit rm <n>` deletes note n from the open shift.

## Behaviour
- Output: `removed: <text>`. The other notes keep their order.
- No open shift: exit 1, stderr `no open shift`.
- Missing n: exit 2, stderr `note number required`. Invalid or out of range: exit 2, stderr `no note <n>`.

## Done when
`target/acceptance/FEAT-027.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
