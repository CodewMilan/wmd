---
id: FEAT-048
title: Limit note length
priority: 48
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-048.test.ts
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
Notes are capped at 280 characters.

## Behaviour
- The limit applies to the final note text (arguments joined with spaces). 280 is allowed.
- Longer: exit 2, stderr `note too long (max 280 characters)`, and nothing is saved.

## Done when
`target/acceptance/FEAT-048.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
