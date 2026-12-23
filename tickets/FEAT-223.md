---
id: FEAT-223
title: Add timeline --last
priority: 223
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-223.test.ts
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
`nightkit timeline --last <N>` shows only the last N timeline lines.

## Behaviour
- Gaps are still measured from the real previous entry. Missing or invalid N: exit 2, `last must be a positive integer`.

## Done when
`target/acceptance/FEAT-223.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
