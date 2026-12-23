---
id: FEAT-025
title: Backdate a note with note --at
priority: 25
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-025.test.ts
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
`nightkit note --at HH:MM <text>` records a note at an earlier time in the open shift.

## Behaviour
- `HH:MM` is two-digit UTC hours (00-23) and minutes (00-59) on the current date (from `NIGHTKIT_NOW`). The note's `at` is that ISO time.
- `--at` works alongside `--tag` and may appear anywhere in the arguments. Output is `noted (n)` where n is the new note count.
- Notes stay sorted by time: a backdated note is inserted in order, not appended.
- Missing or malformed value: exit 2, stderr `invalid --at value`.
- Earlier than the shift start: exit 2, stderr `note time before shift start`. Later than now: exit 2, stderr `note time in the future`.

## Done when
`target/acceptance/FEAT-025.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
