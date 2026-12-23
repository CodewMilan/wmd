---
id: FEAT-208
title: Add mentions --count
priority: 208
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-208.test.ts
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
`nightkit mentions --count` counts distinct mentioned names.

## Behaviour
- Prints `<n> name(s)` using `plural`, including `0 names`. Names are matched lowercased as in `mentions`.

## Done when
`target/acceptance/FEAT-208.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
