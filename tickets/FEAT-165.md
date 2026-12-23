---
id: FEAT-165
title: Add streak --json
priority: 165
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-165.test.ts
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
`nightkit streak --json` prints both streaks as JSON.

## Behaviour
- `{"current":n,"best":m}` using the same rules as `streak` and `streak --best`.

## Done when
`target/acceptance/FEAT-165.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
