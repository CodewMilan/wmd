---
id: FEAT-220
title: Add count --json
priority: 220
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-220.test.ts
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
`nightkit count --json` prints the note count as JSON.

## Behaviour
- Prints `{"notes":n}` with the same rules as `count` (works with `--all`).

## Done when
`target/acceptance/FEAT-220.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
