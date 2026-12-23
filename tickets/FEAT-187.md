---
id: FEAT-187
title: Add handoffs --last
priority: 187
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-187.test.ts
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
`nightkit handoffs --last` prints only the newest handoff.

## Behaviour
- Same line format as `handoffs`. None: `no handoffs yet`.

## Done when
`target/acceptance/FEAT-187.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
