---
id: FEAT-185
title: Add checklist --count
priority: 185
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-185.test.ts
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
`nightkit checklist --count` prints done over total for the latest shift.

## Behaviour
- Prints `<done>/<total> done` (`0/0 done` when empty). No shifts: exit 1, `no shifts yet`.

## Done when
`target/acceptance/FEAT-185.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
