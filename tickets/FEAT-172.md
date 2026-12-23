---
id: FEAT-172
title: Add nightkit longest
priority: 172
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-172.test.ts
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
`nightkit longest` prints the longest note across all shifts.

## Behaviour
- Format `<shift id>  HH:MM  <text> (<n> chars)`. On a tie the earliest note wins.
- No notes: `no notes yet`, exit 0.

## Done when
`target/acceptance/FEAT-172.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
