---
id: FEAT-072
title: Add search --json
priority: 72
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-072.test.ts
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
`nightkit search --json` prints matches as JSON.

## Behaviour
- `--json` may appear anywhere and is not part of the query.
- One line: an array of `{ shift, at, text, tags }` in the normal match order. No matches: `[]`.

## Done when
`target/acceptance/FEAT-072.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
