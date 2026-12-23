---
id: FEAT-180
title: Add search --count
priority: 180
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-180.test.ts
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
`nightkit search <query> --count` prints only the number of matches.

## Behaviour
- Prints `matches: <n>`, including `matches: 0`.

## Done when
`target/acceptance/FEAT-180.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
