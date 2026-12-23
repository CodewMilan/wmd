---
id: FEAT-166
title: Add edit --append
priority: 166
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-166.test.ts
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
`nightkit edit --append <n> <text...>` appends to a note instead of replacing it.

## Behaviour
- New text is the old text, a space, then the given text. Prints `edited (<n>): <new text>`.
- Same errors as `edit`.

## Done when
`target/acceptance/FEAT-166.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
