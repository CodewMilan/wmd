---
id: FEAT-152
title: Add search --limit
priority: 152
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-152.test.ts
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
`nightkit search <query> --limit N` keeps only the first N matches.

## Behaviour
- Reuse the existing limit-flag parser: bad N gives exit 2, `limit must be a positive integer`.
- `--limit N` is not part of the query.

## Done when
`target/acceptance/FEAT-152.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
