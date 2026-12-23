---
id: FEAT-214
title: Add urgent --count
priority: 214
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-214.test.ts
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
`nightkit urgent --count` counts sev 1 notes.

## Behaviour
- Prints `<n> urgent note(s)` using `plural`, including `0 urgent notes`.

## Done when
`target/acceptance/FEAT-214.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
