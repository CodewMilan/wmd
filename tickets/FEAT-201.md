---
id: FEAT-201
title: Add average --last
priority: 201
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-201.test.ts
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
`nightkit average --last <N>` averages only the last N ended shifts.

## Behaviour
- Same output format as `average`. Missing or invalid N: exit 2, `last must be a positive integer`.

## Done when
`target/acceptance/FEAT-201.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
