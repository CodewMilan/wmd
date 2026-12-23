---
id: FEAT-155
title: Add mentions --json
priority: 155
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-155.test.ts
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
`nightkit mentions --json` prints mention counts as JSON.

## Behaviour
- Array of `{name, count}` in the same order as `mentions` (`[]` if none).
- Print on one line with `JSON.stringify`.

## Done when
`target/acceptance/FEAT-155.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
