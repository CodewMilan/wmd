---
id: FEAT-148
title: Add nightkit backup
priority: 148
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-148.test.ts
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
`nightkit backup` writes a backup of all shifts.

## Behaviour
- Writes `<home>/backups/backup-YYYYMMDD-HHMM.json` (UTC now) with exactly the output of `nightkit dump`.
- Prints `backup written: <full path>`.

## Done when
`target/acceptance/FEAT-148.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
