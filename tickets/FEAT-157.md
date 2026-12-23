---
id: FEAT-157
title: Add timeline --json
priority: 157
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-157.test.ts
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
`nightkit timeline --json` prints the timeline as JSON.

## Behaviour
- Array of `{at, gapMinutes, text}` where `gapMinutes` is whole minutes since the previous entry (shift start for the first note).
- A shift without notes prints `[]`. No shifts: exit 1, `no shifts yet`.

## Done when
`target/acceptance/FEAT-157.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
