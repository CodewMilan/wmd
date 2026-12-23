---
id: FEAT-181
title: Add search --since
priority: 181
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-181.test.ts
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
`nightkit search <query> --since <ISO>` keeps matches at or after the timestamp.

## Behaviour
- Invalid or missing value: exit 2, `invalid --since value` (reuse the since-flag parser).

## Done when
`target/acceptance/FEAT-181.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
