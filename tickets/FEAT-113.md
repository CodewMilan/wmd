---
id: FEAT-113
title: Add nightkit summary
priority: 113
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-113.test.ts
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
`nightkit summary` prints a one-line overview of all data.

## Behaviour
- Format: `<n shift(s)> · <n note(s)> · <n incident(s)> (<n> open) · <n handoff(s)>`, counting across all shifts. Open incidents are those with `closedAt` null.

## Done when
`target/acceptance/FEAT-113.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
