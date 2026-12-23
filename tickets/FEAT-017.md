---
id: FEAT-017
title: Add nightkit undo
priority: 17
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-017.test.ts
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
`nightkit undo` removes the last note of the open shift.

## Behaviour
- Removes the last note, saves, and prints `removed: <text>`.
- No open shift: exit 1, stderr `no open shift`.
- Open shift with no notes: exit 1, stderr `nothing to undo`.

## Done when
`target/acceptance/FEAT-017.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
