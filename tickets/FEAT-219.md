---
id: FEAT-219
title: Add pin --last
priority: 219
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-219.test.ts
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
`nightkit pin --last` pins the open shift's last note.

## Behaviour
- Prints `pinned (<n>)` like `pin`. No notes: exit 1, `no notes to pin`. No open shift: exit 1, `no open shift`.

## Done when
`target/acceptance/FEAT-219.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
