---
id: FEAT-073
title: Add version --json
priority: 73
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-073.test.ts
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
`nightkit version --json` prints machine-readable version info.

## Behaviour
- Works for `version` and `--version`. Prints `{"name":"nightkit","version":"<version from target/package.json>"}`.

## Done when
`target/acceptance/FEAT-073.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
