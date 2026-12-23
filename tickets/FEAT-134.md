---
id: FEAT-134
title: Add incident rename
priority: 134
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-134.test.ts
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
`nightkit incident rename <n> <title...>` renames an incident in the open shift.

## Behaviour
- Success prints `incident <n> renamed: <title>`.
- Number errors as for `incident close` (`incident number required`, `no incident <n>`). Empty title: exit 2, `incident title required`.
- Works on open and closed incidents. Keep the existing usage message unchanged.

## Done when
`target/acceptance/FEAT-134.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
