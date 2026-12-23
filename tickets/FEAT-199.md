---
id: FEAT-199
title: Add today --count
priority: 199
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-199.test.ts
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
`nightkit today --count` counts today's notes.

## Behaviour
- Prints `<n> note(s) today` using `plural`, including `0 notes today`.

## Done when
`target/acceptance/FEAT-199.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
