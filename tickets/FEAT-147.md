---
id: FEAT-147
title: Add doctor --fix
priority: 147
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-147.test.ts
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
`nightkit doctor --fix` quarantines corrupt shift files.

## Behaviour
- Moves every `.json` file in `<home>/shifts` that fails to parse into `<home>/corrupt/` (same file name).
- Prints `quarantined <n> file(s)` using `plural`, exit 0. Plain `doctor` is unchanged.

## Done when
`target/acceptance/FEAT-147.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
