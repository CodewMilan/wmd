---
id: FEAT-170
title: Add nightkit first
priority: 170
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-170.test.ts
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
`nightkit first` prints the latest shift's first note.

## Behaviour
- Format `HH:MM  <text>`. Shift without notes: `no notes`. No shifts: exit 1, `no shifts yet`.

## Done when
`target/acceptance/FEAT-170.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
