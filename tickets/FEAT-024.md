---
id: FEAT-024
title: Add nightkit prune --keep
priority: 24
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-024.test.ts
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
`nightkit prune --keep <n>` deletes old ended shifts so the folder does not grow forever.

## Behaviour
- Keeps the newest `n` ended shifts (by `startedAt`) and deletes the older ended ones. The open shift is never deleted.
- Prints `pruned <deleted count>`.
- `--keep` missing, without a value, negative, or not an integer: exit 2, stderr `keep must be a non-negative integer`.

## Done when
`target/acceptance/FEAT-024.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
