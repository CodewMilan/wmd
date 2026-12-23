---
id: FEAT-190
title: Add start --ago
priority: 190
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-190.test.ts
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
`nightkit start --ago <minutes>` starts the shift N minutes before now.

## Behaviour
- The shift id and `startedAt` use that time.
- Invalid minutes: exit 2, `ago must be a positive integer`.

## Done when
`target/acceptance/FEAT-190.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
