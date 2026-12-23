---
id: FEAT-169
title: Add nightkit count
priority: 169
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-169.test.ts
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
`nightkit count` prints how many notes the open shift has.

## Behaviour
- Prints `<n> note(s)` using `plural`. No open shift: exit 1, `no open shift`.
- `--all` counts notes in every shift and never fails (`0 notes`).

## Done when
`target/acceptance/FEAT-169.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
