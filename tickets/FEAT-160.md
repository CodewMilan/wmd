---
id: FEAT-160
title: Add busiest --json
priority: 160
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-160.test.ts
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
`nightkit busiest --json` prints the busiest hour as JSON.

## Behaviour
- `{"hour":h,"notes":n}` with h as a number 0-23; no notes: `{"hour":null,"notes":0}`.

## Done when
`target/acceptance/FEAT-160.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
