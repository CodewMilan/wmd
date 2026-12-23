---
id: FEAT-110
title: Add note --sev
priority: 110
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-110.test.ts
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
`nightkit note --sev <1|2|3> <text...>` records a severity.

## Behaviour
- Stores `sev` as a number on the note. Notes without a severity have no `sev` key.
- Any other or missing value: exit 2, stderr `sev must be 1, 2 or 3`.

## Done when
`target/acceptance/FEAT-110.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
