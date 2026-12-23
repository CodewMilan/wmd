---
id: FEAT-041
title: Add nightkit unpin
priority: 41
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-041.test.ts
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
`nightkit unpin <n>` clears the pinned mark.

## Behaviour
- Removes the `pinned` key from note n (not `false`) and prints `unpinned (n)`, even if it was not pinned.
- Same errors as `pin`.

## Done when
`target/acceptance/FEAT-041.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
