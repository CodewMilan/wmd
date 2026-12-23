---
id: FEAT-039
title: Add nightkit gaps
priority: 39
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-039.test.ts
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
`nightkit gaps` finds the longest quiet stretch in the latest shift.

## Behaviour
- Entries are the shift start, each note, and the end (or now if the shift is open).
- Print `longest quiet stretch: <duration> (<HH:MM>-<HH:MM>)` for the longest gap between consecutive entries. On a tie, the earliest wins.
- No shifts: exit 1, stderr `no shifts yet`.

## Done when
`target/acceptance/FEAT-039.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
