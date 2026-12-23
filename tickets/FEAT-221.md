---
id: FEAT-221
title: Add tags --count
priority: 221
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-221.test.ts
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
`nightkit tags --count` counts distinct tags.

## Behaviour
- Prints `<n> tag(s)` using `plural`, including `0 tags`.

## Done when
`target/acceptance/FEAT-221.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
