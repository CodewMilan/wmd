---
id: FEAT-195
title: Add end --dry-run
priority: 195
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-195.test.ts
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
`nightkit end --dry-run` previews ending the open shift.

## Behaviour
- Prints `would end ` followed by exactly what `end` would print after `ended `, and saves nothing.
- No open shift: exit 1, `no open shift`.

## Done when
`target/acceptance/FEAT-195.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
