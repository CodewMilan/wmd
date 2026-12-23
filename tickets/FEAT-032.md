---
id: FEAT-032
title: Record the shift owner on start
priority: 32
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-032.test.ts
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
`nightkit start` stores the configured name on the new shift.

## Behaviour
- If config has a `name`, the shift file gets `"owner": "<name>"`.
- Without a configured name the shift has no `owner` key at all, so the file is unchanged from before.

## Done when
`target/acceptance/FEAT-032.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
