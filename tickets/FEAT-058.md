---
id: FEAT-058
title: Add nightkit handoff
priority: 58
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-058.test.ts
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
`nightkit handoff <name...>` ends the open shift and records who took over.

## Behaviour
- Ends the shift at now like `end`, stores `"handoffTo": "<name>"` (arguments joined with spaces) on the shift.
- Prints the `end` summary plus ` · handed to <name>`, for example `ended shift-20261223-1700 · 1 note · 6h 30m · handed to Sam Lee`.
- No open shift: exit 1, stderr `no open shift`. Missing name: exit 2, stderr `handoff name required`.

## Done when
`target/acceptance/FEAT-058.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
