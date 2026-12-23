---
id: FEAT-050
title: Backdate the end with end --at
priority: 50
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-050.test.ts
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
`nightkit end --at HH:MM` closes the shift at an earlier time.

## Behaviour
- Same `HH:MM` rules as `note --at`. The summary line uses the given end time for the duration.
- Before the shift start or the last note: exit 2, stderr `end time before last entry`. Later than now: exit 2, stderr `end time in the future`.
- Malformed value: exit 2, stderr `invalid --at value`.

## Done when
`target/acceptance/FEAT-050.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
