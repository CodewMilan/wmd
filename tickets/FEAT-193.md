---
id: FEAT-193
title: Add unpin --all
priority: 193
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-193.test.ts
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
`nightkit unpin --all` unpins every note in the open shift.

## Behaviour
- Prints `unpinned <n> note(s)` using `plural`. No open shift: exit 1, `no open shift`.

## Done when
`target/acceptance/FEAT-193.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
