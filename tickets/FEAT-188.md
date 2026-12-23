---
id: FEAT-188
title: Add config list --json
priority: 188
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-188.test.ts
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
`nightkit config list --json` prints the set config keys as JSON.

## Behaviour
- One-line object with only the keys that are set, in the usual key order (`{}` when none).

## Done when
`target/acceptance/FEAT-188.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
