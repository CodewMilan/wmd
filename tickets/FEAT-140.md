---
id: FEAT-140
title: Add checklist --json
priority: 140
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-140.test.ts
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
`nightkit checklist --json` prints the latest shift's checklist as JSON.

## Behaviour
- Prints the stored checklist array on one line (`[]` if none).
- No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-140.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
