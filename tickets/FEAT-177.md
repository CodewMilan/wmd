---
id: FEAT-177
title: Add report --last
priority: 177
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-177.test.ts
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
`nightkit report --last <N>` shows only the last N notes.

## Behaviour
- Same layout; `Notes:` counts the shown notes.
- Missing or invalid N: exit 2, stderr `last must be a positive integer`.

## Done when
`target/acceptance/FEAT-177.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
