---
id: FEAT-206
title: Add version --short
priority: 206
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-206.test.ts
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
`nightkit version --short` prints only the version number.

## Behaviour
- Prints e.g. `0.1.0`, the same version as `nightkit version`.

## Done when
`target/acceptance/FEAT-206.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
