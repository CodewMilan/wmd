---
id: FEAT-218
title: Add edit --last
priority: 218
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-218.test.ts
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
`nightkit edit --last <text...>` replaces the open shift's last note.

## Behaviour
- Prints `edited (<n>): <text>` like `edit`. No notes: exit 1, `no notes to edit`. Other errors as `edit`.

## Done when
`target/acceptance/FEAT-218.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`, including the duplication rules.
