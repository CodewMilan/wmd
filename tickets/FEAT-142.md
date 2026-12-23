---
id: FEAT-142
title: Add today --json
priority: 142
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-142.test.ts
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
`nightkit today --json` prints today's notes as JSON.

## Behaviour
- One-line array of `{shift, at, text}` objects in the same order as `today` (`[]` if none).

## Done when
`target/acceptance/FEAT-142.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
