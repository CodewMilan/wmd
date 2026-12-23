---
id: FEAT-080
title: Add export --csv --id
priority: 80
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-080.test.ts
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
`nightkit export --csv --id <id>` exports one chosen shift.

## Behaviour
- Same CSV as `export --csv`, for the named shift instead of the latest.
- Unknown id: exit 1, stderr `unknown shift: <id>`. Missing value: exit 2, stderr `id value required`.

## Done when
`target/acceptance/FEAT-080.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
