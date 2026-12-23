---
id: FEAT-040
title: Add nightkit pin
priority: 40
maxFilesTouched: 6
scope:
  - target/src/*
  - target/test/*
acceptanceTests:
  - acceptance/FEAT-040.test.ts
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
`nightkit pin <n>` marks note n in the open shift as important.

## Behaviour
- Sets `"pinned": true` on the note and prints `pinned (n)`. Unpinned notes have no `pinned` key.
- No open shift: exit 1, stderr `no open shift`. Missing n: exit 2, stderr `note number required`. Invalid n: exit 2, stderr `no note <n>`.

## Done when
`target/acceptance/FEAT-040.test.ts` passes and `npm test` in `target/` stays green. Follow `target/CONVENTIONS.md`.
