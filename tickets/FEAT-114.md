---
id: FEAT-114
title: Add note --pin
priority: 114
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-114.test.ts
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
`nightkit note --pin <text...>` pins a note as it is written.

## Behaviour
- Stores `pinned: true` on the new note, exactly as `pin` would. Output stays `noted (n)`.

## Done when
`target/acceptance/FEAT-114.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
