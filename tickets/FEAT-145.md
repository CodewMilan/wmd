---
id: FEAT-145
title: Add handoffs --json
priority: 145
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-145.test.ts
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
`nightkit handoffs --json` prints handoffs as JSON.

## Behaviour
- One-line array of `{id, to}` objects, oldest first (`[]` if none).

## Done when
`target/acceptance/FEAT-145.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
