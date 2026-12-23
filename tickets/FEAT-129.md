---
id: FEAT-129
title: Add report --until
priority: 129
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-129.test.ts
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
`nightkit report --until <ISO timestamp>` shows only notes strictly before the timestamp.

## Behaviour
- Same report layout; `Notes:` counts the shown notes (mirror how `--since` works).
- Missing or unparseable value: exit 2, stderr `invalid --until value`.

## Done when
`target/acceptance/FEAT-129.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
