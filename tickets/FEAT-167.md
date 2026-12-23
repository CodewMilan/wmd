---
id: FEAT-167
title: Add pins --count
priority: 167
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-167.test.ts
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
`nightkit pins --count` counts pinned notes.

## Behaviour
- Prints `<n> pinned note(s)` using `plural`, including `0 pinned notes`.

## Done when
`target/acceptance/FEAT-167.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
