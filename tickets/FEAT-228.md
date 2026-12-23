---
id: FEAT-228
title: Add daily --last
priority: 228
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-228.test.ts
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
`nightkit daily --last <N>` keeps only the last N days.

## Behaviour
- Same line format as `daily`. Missing or invalid N: exit 2, `last must be a positive integer`.

## Done when
`target/acceptance/FEAT-228.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
