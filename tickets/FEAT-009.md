---
id: FEAT-009
title: Add nightkit end
priority: 9
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-009.test.ts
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
`nightkit end` closes the open shift.

## Behaviour
- Sets `endedAt` to now, saves, and prints `ended <id> · <n note(s)> · <duration>`. Example: `ended shift-20261223-1700 · 2 notes · 6h 30m`.
- No open shift: exit 1, stderr `no open shift`.
- After ending, `status` says `no open shift` and `start` can open a new shift.

## Done when
`target/acceptance/FEAT-009.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
