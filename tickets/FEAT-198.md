---
id: FEAT-198
title: Add links --count
priority: 198
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-198.test.ts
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
`nightkit links --count` counts linked notes.

## Behaviour
- Prints `<n> link(s)` using `plural`, including `0 links`.

## Done when
`target/acceptance/FEAT-198.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
