---
id: FEAT-123
title: Add tags --shift
priority: 123
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-123.test.ts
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
`nightkit tags --shift <id>` counts tags within one shift.

## Behaviour
- Same output format and order as `nightkit tags`.
- Shift without tags: stdout `no tags yet`.
- Unknown id: exit 1, stderr `unknown shift: <id>`. Missing value: exit 2, stderr `id value required` (reuse the id-flag parser).

## Done when
`target/acceptance/FEAT-123.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
