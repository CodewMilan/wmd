---
id: FEAT-215
title: Add checklist --open
priority: 215
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-215.test.ts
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
`nightkit checklist --open` lists only items that are not done.

## Behaviour
- Same line format as `checklist`, keeping each item's original number.
- None open: `no open items`. No shifts: exit 1, `no shifts yet`.

## Done when
`target/acceptance/FEAT-215.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
