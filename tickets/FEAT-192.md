---
id: FEAT-192
title: Add rm --tag
priority: 192
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-192.test.ts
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
`nightkit rm --tag <tag>` removes every note with that tag from the open shift.

## Behaviour
- Tag is matched lowercased. Prints `removed <n> note(s)` using `plural`.
- Missing tag: exit 2, `tag value required`. No open shift: exit 1, `no open shift`.

## Done when
`target/acceptance/FEAT-192.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
