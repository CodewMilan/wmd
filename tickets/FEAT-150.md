---
id: FEAT-150
title: Add undo --dry-run
priority: 150
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-150.test.ts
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
`nightkit undo --dry-run` previews what undo would remove.

## Behaviour
- Prints `would remove: <text>` and changes nothing.
- Same errors as `undo` (`no open shift`, `nothing to undo`).

## Done when
`target/acceptance/FEAT-150.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
