---
id: FEAT-005
title: Add formatting helpers for durations, ids, clocks and counts
priority: 5
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-005.test.ts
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
Create `target/src/format.ts` with the pure helpers the commands share.

## Behaviour
- `formatDuration(ms: number): string` prints whole hours and two-digit minutes, rounded down: `0h 00m`, `0h 05m`, `2h 05m`, `30h 00m`.
- `shiftIdFor(iso: string): string` returns `shift-YYYYMMDD-HHMM` in UTC, for example `shift-20261223-1705`.
- `clock(iso: string): string` returns the UTC time as `HH:MM`.
- `plural(n: number, word: string): string` returns `1 note`, `0 notes`, `2 shifts`.

## Done when
`target/acceptance/FEAT-005.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
