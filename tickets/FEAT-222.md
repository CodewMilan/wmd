---
id: FEAT-222
title: Add search --first
priority: 222
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-222.test.ts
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
`nightkit search <query> --first` prints only the earliest match.

## Behaviour
- Same line format as `search`; none: `no matches`.

## Done when
`target/acceptance/FEAT-222.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
