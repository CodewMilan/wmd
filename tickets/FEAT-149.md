---
id: FEAT-149
title: Add nightkit backups
priority: 149
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-149.test.ts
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
`nightkit backups` lists backup files.

## Behaviour
- One line per file in `<home>/backups`, sorted by name: `<file name>  <n shift(s)>` (count of shifts in the file).
- None: stdout `no backups`, exit 0.
- Relies on `nightkit backup` from FEAT-148.

## Done when
`target/acceptance/FEAT-149.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
