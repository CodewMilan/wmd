---
id: FEAT-184
title: Add checklist remove
priority: 184
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-184.test.ts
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
`nightkit checklist remove <n>` deletes a checklist item from the open shift.

## Behaviour
- Prints `item <n> removed: <text>`. Number errors as for `checklist done`.
- Keep the existing usage message unchanged.

## Done when
`target/acceptance/FEAT-184.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
