---
id: FEAT-183
title: Add incidents --count
priority: 183
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-183.test.ts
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
`nightkit incidents --count` summarises the latest shift's incidents.

## Behaviour
- Prints `<open> open, <closed> closed`. No shifts: exit 1, `no shifts yet`.

## Done when
`target/acceptance/FEAT-183.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
